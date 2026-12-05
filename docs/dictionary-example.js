// Ví dụ đơn giản: gọi khi người học gửi form, không tự lưu dữ liệu nhận được.
export async function getEnglishDefinition(word) {
  const value = word.trim().toLowerCase();
  if (!/^[a-z]+(?:['-][a-z]+)*$/.test(value)) {
    throw new Error("Hãy nhập một từ tiếng Anh hợp lệ.");
  }
  const response = await fetch(
    `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(value)}`,
  );
  if (response.status === 404) throw new Error("Không tìm thấy từ.");
  if (!response.ok) throw new Error("Từ điển đang lỗi, hãy thử lại.");
  const entries = await response.json();
  return entries[0]; // word, phonetics[], meanings[].definitions[]
}
// Khi render định nghĩa nhận từ API, dùng textContent để tránh chèn HTML.
// Định nghĩa là tiếng Anh. Người học tự kiểm chứng/nhập nghĩa Việt trước khi lưu.
// Bản đầy đủ có timeout, validation và kiểm tra response: js/dictionary-api.js.
