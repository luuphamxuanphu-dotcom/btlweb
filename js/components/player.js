import { $, esc, toast } from "../ui.js";
/** Audio thật: seek chính xác. Web Speech: tua theo vị trí từ ước lượng.
 * Fallback từ vựng là WAV tổng hợp cục bộ; fallback chung là âm không lời,
 * luôn ghi nhãn để không bị hiểu nhầm thành bản đọc tiếng Anh. */
export function mountPlayer(
  host,
  {
    text,
    audioUrl = "",
    fallbackUrl = "",
    label = "Bản đọc mô phỏng",
    lang = "en-US",
  },
) {
  const tokens = String(text || "")
      .split(/\s+/)
      .filter(Boolean),
    duration = Math.max(3, Math.ceil(tokens.length / 2.3));
  let position = 0,
    rate = 1,
    playing = false,
    start = 0,
    interval,
    disposed = false,
    speechToken = 0,
    mode = audioUrl ? "audio" : "speech";
  const fallbackPath =
    fallbackUrl ||
    new URL("../../assets/audio/simulation.wav", import.meta.url).href;
  host.innerHTML = `<div class="audio-panel"><div class="row between"><strong>${esc(label)}</strong><span class="badge">${audioUrl ? "Audio" : "Web Speech · mô phỏng"}</span></div>${audioUrl ? `<audio data-audio preload="metadata" src="${esc(audioUrl)}" controls></audio>` : ""}<audio data-fallback preload="none" src="${esc(fallbackPath)}"></audio><div class="audio-wave" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => `<i style="height:${12 + ((i * 13) % 34)}px"></i>`).join("")}</div><div class="row"><button class="btn primary" type="button" data-play>▶ Phát</button><button class="btn" type="button" data-pause>Tạm dừng</button><button class="btn" type="button" data-rewind>↺ 5 giây</button><label class="inline-select">Tốc độ<select data-rate aria-label="Tốc độ phát"><option value="0.75">0.75x</option><option value="1" selected>1.0x</option><option value="1.25">1.25x</option></select></label><button class="btn sm" type="button" data-fallback-play>Audio dự phòng</button></div><p class="small muted" data-time></p><p class="small muted" data-player-note>${audioUrl ? "Điều khiển audio cục bộ." : "Giọng thiết bị; tua 5 giây bắt đầu lại từ vị trí từ ước lượng."}</p></div>`;
  const audio = $("[data-audio]", host),
    fallback = $("[data-fallback]", host),
    note = $("[data-player-note]", host);
  const media = () => (mode === "fallback" ? fallback : audio);
  function time() {
    if (disposed) return;
    const active = media();
    $("[data-time]", host).textContent = active
      ? `${Math.floor(active.currentTime || 0)} / ${Math.ceil(active.duration) || "…"} giây`
      : `Đồng hồ mô phỏng: ${Math.floor(position)} / ~${duration} giây`;
  }
  function cancel() {
    speechToken++;
    clearInterval(interval);
    audio?.pause();
    fallback.pause();
    window.speechSynthesis?.cancel();
    playing = false;
  }
  function playMedia(active) {
    active.playbackRate = rate;
    active
      .play()
      .catch(() =>
        toast(
          "Không phát được audio. Có thể dùng transcript hoặc thử lại bằng nút Phát.",
        ),
      );
  }
  function playFallback() {
    cancel();
    mode = "fallback";
    note.textContent = fallbackUrl
      ? "Audio từ vựng dự phòng được tổng hợp sẵn: chỉ đọc từ, không đọc cả ví dụ."
      : "Audio dự phòng là âm mô phỏng không lời để thử điều khiển. Dùng transcript để luyện ngôn ngữ thủ công.";
    playMedia(fallback);
    time();
  }
  function play() {
    if (disposed) return;
    cancel();
    if (mode === "audio" || mode === "fallback") {
      playMedia(media());
      return;
    }
    if (position >= duration) position = 0;
    if (!("speechSynthesis" in window)) {
      playFallback();
      return;
    }
    const token = speechToken,
      utterance = new SpeechSynthesisUtterance(
        tokens.slice(Math.floor(position * 2.3)).join(" "),
      );
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.onerror = (event) => {
      if (
        disposed ||
        token !== speechToken ||
        ["canceled", "interrupted"].includes(event.error)
      )
        return;
      playFallback();
    };
    window.speechSynthesis.speak(utterance);
    playing = true;
    start = Date.now() - (position / rate) * 1000;
    interval = setInterval(() => {
      position = Math.min(duration, ((Date.now() - start) / 1000) * rate);
      time();
      if (position >= duration) cancel();
    }, 200);
  }
  $("[data-play]", host).onclick = play;
  $("[data-pause]", host).onclick = cancel;
  $("[data-fallback-play]", host).onclick = playFallback;
  $("[data-rewind]", host).onclick = () => {
    const active = media();
    if (active) {
      active.currentTime = Math.max(0, active.currentTime - 5);
      time();
    } else {
      const resume = playing;
      cancel();
      position = Math.max(0, position - 5);
      time();
      if (resume) play();
    }
  };
  $("[data-rate]", host).onchange = (e) => {
    rate = Number(e.target.value);
    const active = media();
    if (active) active.playbackRate = rate;
    else if (playing) play();
  };
  for (const active of [audio, fallback].filter(Boolean)) {
    active.ontimeupdate = time;
    active.onerror = () => {
      note.textContent =
        "Không tải được audio. Hãy dùng transcript hoặc kiểm tra lại tệp dự phòng.";
    };
  }
  time();
  return {
    play,
    stop: cancel,
    dispose: () => {
      cancel();
      disposed = true;
    },
  };
}
