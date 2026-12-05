import { $, esc, speak } from "../ui.js";
import { lookupWord } from "../domain/ai-mock.js";
import { lookupDictionary } from "../dictionary-api.js";
import { normalizeVideoWord, saveVideoWord } from "./video-word-store.js";

// Thẻ tra nhanh đặt cạnh player. Không tự ghi từ mới khi chỉ bấm xem nghĩa.
export function mountVideoWordCard(host, { api, user, lessonId, onSaved }) {
  let requestId = 0;
  function open(word) {
    const key = normalizeVideoWord(word);
    const db = api.snapshot();
    const saved = db.personalWords.find(item =>
      item.studentId === user.id && normalizeVideoWord(item.word) === key);
    let entry = saved || lookupWord(key, db);
    const known = Boolean(saved || entry.known);
    const currentRequest = ++requestId;
    host.hidden = false;
    host.innerHTML = `<div class="row between"><div><strong>${esc(key)}</strong> <span data-ipa>${esc(entry.phonetic || "Chưa có IPA")}</span></div><button type="button" class="btn sm" data-close-card aria-label="Đóng thẻ tra từ">×</button></div>
      <p data-example class="small muted">${esc(entry.example || "Chưa có ví dụ")}</p>
      <div class="row"><button type="button" class="btn sm" data-pronounce>Nghe phát âm</button><button type="button" class="btn sm" data-online ${key.includes(" ") ? "disabled" : ""}>Tra bổ sung</button></div>
      <p class="small muted">${saved ? "Từ đã lưu của bạn" : known ? "Nghĩa từ học liệu LinguaFlow" : "Chưa có nghĩa Việt được kiểm chứng. Bạn có thể nhập thủ công."}</p>
      <form data-word-form><label>Nghĩa tiếng Việt<input name="meaning" maxlength="240" required value="${esc(known ? entry.meaning || entry.meaning_vi || "" : "")}"></label><button class="btn primary" type="submit">${saved ? "Cập nhật Cần ôn" : "Lưu vào Cần ôn"}</button></form>
      <p data-word-state role="status"></p>`;
    const status = $("[data-word-state]", host);
    $("[data-close-card]", host).onclick = () => { requestId++; host.hidden = true; host.replaceChildren(); };
    $("[data-pronounce]", host).onclick = () => speak(key);
    $("[data-online]", host).onclick = async (event) => {
      const button = event.currentTarget;
      button.disabled = true;
      status.textContent = "Đang tra bổ sung…";
      try {
        const result = await lookupDictionary(key);
        if (currentRequest !== requestId) return;
        const definition = result.meanings[0]?.definitions[0];
        entry = { ...entry, phonetic: result.phonetic || entry.phonetic,
          example: definition?.example_en || entry.example, source: result.source,
          sourceUrls: result.sourceUrls, license: result.license };
        $("[data-ipa]", host).textContent = entry.phonetic || "Chưa có IPA";
        $("[data-example]", host).textContent = entry.example || definition?.definition_en || "Chưa có ví dụ";
        status.textContent = "Đã tra IPA/định nghĩa tiếng Anh. Kiểm tra hoặc nhập nghĩa Việt trước khi lưu.";
      } catch (error) {
        if (currentRequest === requestId) status.textContent = `${error.message} Bạn có thể nhập nghĩa thủ công.`;
      } finally {
        if (currentRequest === requestId) button.disabled = false;
      }
    };
    $("[data-word-form]", host).onsubmit = async (event) => {
      event.preventDefault();
      const button = $("[type=submit]", event.currentTarget);
      button.disabled = true;
      status.textContent = "Đang lưu từ…";
      try {
        await saveVideoWord({ api, user, lessonId, word: key,
          meaning: event.currentTarget.elements.meaning.value, entry });
        if (currentRequest !== requestId) return;
        status.textContent = "Đã lưu vào Cần ôn.";
        button.textContent = "Cập nhật Cần ôn";
        onSaved();
      } catch (error) {
        if (currentRequest === requestId) status.textContent = `Chưa lưu: ${error.message}`;
      } finally {
        if (currentRequest === requestId) button.disabled = false;
      }
    };
    host.scrollIntoView({ block: "nearest" });
  }
  return { open, dispose() { requestId++; host.replaceChildren(); } };
}
