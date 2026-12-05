# LinguaFlow — P3: Dictation & Cloze

**CSE122 / BTL-07 — Hệ thống hỗ trợ giảng dạy và học tập tiếng Anh**

Gói mã nguồn để nhóm và Codex review trước khi tích hợp vào LinguaFlow. Đây là module thuật toán độc lập, không phải một website mới. Không thay thế giao diện, curriculum, player, transcript, Mock API, Flashcard hoặc cơ chế lưu tiến độ hiện có.

## 1. Phạm vi và trạng thái

- P0 và P1 đã triển khai, P2 đang được kiểm tra local (trạng thái do nhóm cung cấp; repository chưa được kiểm tra trong lần bàn giao này).
- Gói này chỉ triển khai logic thuần P3. P4–P6 là kế hoạch, không phải tính năng đã được lập trình hay kiểm thử.
- Các hành vi Studee là yêu cầu tham khảo do nhóm quan sát. Thuật toán, cách tính điểm và quy tắc hoàn thành trong gói này là thiết kế độc lập của LinguaFlow, không khẳng định là thuật toán Studee.
- Giữ HTML/CSS/JavaScript ES6 thuần, LocalStorage qua Mock API hiện có. Không có dependency bên ngoài, API key, request mạng, DOM, timer hay thao tác LocalStorage trong module thuật toán.
- Không thay đổi 16 màn hình bắt buộc hoặc 10 thực thể dữ liệu chính nếu chưa có lý do nghiệp vụ và quyết định của nhóm.

## 2. Thành phần bàn giao

| File | Vai trò |
| --- | --- |
| `video-exercises.js` | 5 hàm export ES module: `normalizeTokens`, `alignDictation`, `makeCloze`, `gradeCloze`, `hintCloze` |
| `video-exercises.test.mjs` | 39 kiểm thử bằng `node:test` và `node:assert/strict` |
| `README-integration.md` | Hướng dẫn tích hợp, lộ trình P0–P6, tiêu chí nghiệm thu và giới hạn |

### Chạy kiểm thử độc lập trước khi chép vào dự án

Giải nén ZIP, mở Terminal trong thư mục có 3 file. Dùng Node.js 22.7+ (đã kiểm tra trên Node.js 22.16.0):

```bash
node --version
node --test video-exercises.test.mjs
```

Kỳ vọng: `tests 39`, `pass 39`, `fail 0`.

File `.mjs` dùng ES module. Node.js phiên bản nêu trên tự nhận diện cú pháp `export` của file `.js` khi không có `package.json` khai báo kiểu module. Nếu đặt vào một dự án có `"type": "commonjs"`, hoặc bản Node cũ không tự nhận diện, hãy kiểm thử trong thư mục riêng có `package.json` chứa `{"type":"module","private":true}`. Không tự ý đổi kiểu module của toàn bộ repository. `node:test` chỉ dùng khi phát triển, không tải vào trình duyệt.

## 3. API của module thuật toán

### 3.1 `normalizeTokens(text)`

Nhận chuỗi, trả về mảng từ theo thứ tự. Chuyển chữ thường; chuẩn hóa NFC và dấu nháy cong; gom khoảng trắng; bỏ dấu câu bao quanh. Dấu nháy giữa hai phần của từ được giữ lại: `I'm`, `don't`, `we're` đều là một token. Token là từ tiếng Anh/chữ Latin có dấu hoặc chữ số; dấu gạch nối và dấu câu khác là dấu phân cách. Không tự sửa lỗi chính tả, không bỏ dấu tiếng Việt. Giá trị không phải chuỗi gây `TypeError`.

```js
normalizeTokens("  I’m READY, don’t worry! ");
// ["i'm", "ready", "don't", "worry"]
```

### 3.2 `alignDictation(expectedText, actualText)`

Dùng Levenshtein ở cấp độ từ. Ma trận `dp[i][j]` lưu số phép sửa tối thiểu để chuyển `i` từ đầu của câu gốc thành `j` từ đầu của câu trả lời. Một phép thay thế, thêm hoặc xóa từ có chi phí 1. Từ khớp có chi phí 0. Truy vết ma trận để trả về các thao tác theo thứ tự câu. Nếu có nhiều cách truy vết đồng hạng, ưu tiên match, substitute, delete, insert để kết quả ổn định.

```js
const result = alignDictation('I really like tea.', 'I like coffee.');
// distance: 2; expectedWordCount: 4; actualWordCount: 3; accuracy: 50
// operations: match(i), delete(really), match(like), substitute(tea -> coffee)
```

| `operations[].type` | Ý nghĩa | Hiển thị đề xuất |
| --- | --- | --- |
| `match` | Đúng từ | Đúng, biểu tượng hoặc chữ màu thành công |
| `substitute` | Thay từ gốc bằng từ khác | Sai từ, có thể hiển thị đáp án sau Check/Reveal |
| `insert` | Thừa từ trong câu nhập | Thừa; `expected` và `expectedIndex` là `null` |
| `delete` | Thiếu từ trong câu nhập | Thiếu; `actual` và `actualIndex` là `null` |

Kết quả có `expectedTokens`, `actualTokens`, `expectedWordCount`, `actualWordCount`, `operations`, `distance`, `accuracy`. Mỗi operation có `type`, `expectedIndex`, `actualIndex`, `expected`, `actual`. Chỉ số từ bắt đầu từ 0, không phải chỉ số ký tự.

**Công thức chấm độc lập của LinguaFlow:**

```js
accuracy = expectedWordCount === 0
  ? null
  : Math.max(0, 1 - distance / expectedWordCount) * 100;
```

Không làm tròn trong thuật toán; UI dùng `accuracy.toFixed(1)` nếu muốn. Câu gốc rỗng hoặc chỉ có dấu câu là dữ liệu bài học không hợp lệ: không ghi điểm, không đánh dấu hoàn thành. Câu trả lời rỗng với câu gốc hợp lệ nhận 0 điểm nếu gọi hàm; UI nên vô hiệu hóa Check khi chưa nhập để tránh lần thử vô nghĩa. Từ lặp được căn theo vị trí; có thể có nhiều cách căn tối ưu nhưng distance không đổi. Độ phức tạp thời gian và bộ nhớ O(m*n); gọi theo từng cue, không truyền transcript hàng nghìn từ. Có thể giới hạn đầu vào ở controller, ví dụ tối đa 200 từ/câu, sau khi nhóm thống nhất.

### 3.3 `makeCloze(text, blankIndices)`

Nhận câu và mảng chỉ số token cần ẩn. Chỉ số nguyên, không âm và nhỏ hơn số token. Loại trùng, sắp tăng dần, không thay đổi mảng đầu vào. Không dùng random. Mỗi từ lặp vẫn có một tokenIndex riêng. Chỉ số không phải số nguyên gây `TypeError`, ngoài phạm vi gây `RangeError`. Mảng rỗng hợp lệ nhưng không tạo bài để chấm.

```js
const cloze = makeCloze('We drink tea every morning.', [4, 2, 4]);
// blankIndices: [2, 4]
// blanks: [{tokenIndex: 2, expected: 'tea'}, {tokenIndex: 4, expected: 'morning'}]
// UI: We drink [____] every [____].
```

Model có `tokens`, `blankIndices`, `blanks`, `parts`. `parts` gồm đoạn chữ/dấu câu `type: 'text'`, từ hiển thị `type: 'word'` và ô trống `type: 'blank'`. Chỉ `blank` không có trường `text`. Các từ hiển thị giữ chữ hoa/thường và dấu câu (khoảng trắng/dấu nháy được chuẩn hóa). Render `parts` theo thứ tự, không render `tokens` hay `blanks.expected` trước khi học viên được phép xem đáp án.

Dữ liệu bài học nên lưu `cueId`, danh sách `blankIndices` và phiên bản transcript. Nếu sửa nội dung cue, kiểm tra hoặc tạo lại chỉ số trống, không áp đáp án cũ vào câu mới. Ưu tiên giảng viên chọn từ phù hợp CEFR/curriculum. Nếu sau này tự chọn từ, lưu danh sách chỉ số đã chọn một lần, không chọn lại khi render/reload. Gói này không tự sinh độ khó hay lấy ngẫu nhiên từ.

### 3.4 `gradeCloze(cloze, answers = {})`

`answers` là object theo chỉ số token (không phải thứ tự ô trống), ví dụ `{2:'tea',4:'morning'}`. Chuẩn hóa từng đáp án như câu gốc. Đáp án rỗng, `null`, dấu câu hoặc thiếu key là `unanswered`; một token đúng là `correct`; các trường hợp còn lại là `incorrect`. Key ngoài danh sách blank gây `RangeError`, giá trị không phải chuỗi/null gây `TypeError`.

```js
const cloze = makeCloze('We drink tea every morning.', [2, 4]);
gradeCloze(cloze, {2:' Tea! ', 4:''});
// correctCount: 1, unansweredCount: 1, canCheck: false, accuracy: null
gradeCloze(cloze, {2:' Tea! ', 4:'night'});
// correctCount: 1, incorrectCount: 1, canCheck: true, accuracy: 50
```

Kết quả trả về `results`, `total`, `correctCount`, `incorrectCount`, `unansweredCount`, `isComplete`, `canCheck`, `accuracy`. `results` gồm `{tokenIndex, expected, actual, status}`. Chỉ chấm điểm cuối khi tất cả các ô đã có nội dung. Điểm là `correctCount / total * 100`. Thiết kế bảo thủ của nhóm: Check vô hiệu hóa khi còn bất cứ ô nào rỗng, không chỉ khi tất cả ô rỗng. UI có thể dùng `canCheck`, nhưng không render `results` để báo đúng/sai trước khi bấm Check. Không coi `isComplete` của lần nhập là trạng thái đã hoàn thành bài học: trạng thái nghiệp vụ còn tùy chính sách Check/đạt chuẩn của nhóm.

### 3.5 `hintCloze(cloze, tokenIndex)`

Trả về `{tokenIndex, prefix}`; prefix là chữ cái/ký tự đầu tiên đã chuẩn hóa. Không cập nhật `answers`, điểm, model hay tiến độ. Gọi lặp lại cho một ô trả cùng một chữ. Với từ chỉ một ký tự, chữ đầu cũng chính là từ đó; có thể ẩn Hint cho ô này nếu nhóm muốn tăng độ khó. Chỉ số không phải ô trống gây lỗi.

```js
const c = makeCloze('We drink tea every morning.', [2, 4]);
const answers = {2:'tea'};
hintCloze(c, 4); // {tokenIndex: 4, prefix: 'm'}
gradeCloze(c, answers); // accuracy: null; không tự điền 'm' hoặc 'morning'
```

Hint nên hiển thị cạnh ô nhập (text hoặc placeholder), không gán vào `input.value`, không dispatch submit và không cộng điểm. Sau khi người học tự nhập đúng, điểm tính bình thường, không có bonus. Nếu muốn quy tắc trừ điểm do dùng Hint, cần quyết định riêng của nhóm; module hiện tại không trừ điểm.

## 4. Adapter tích hợp vào repository hiện có

### 4.1 Kiểm tra trước khi chép file

1. Đọc `AGENTS.md`, `README.md`, `docs/features/video-learning.md` nếu tồn tại, và kiểm tra `git status`.
2. Xác nhận P2 đã qua kiểm thử liên quan. Tìm player hiện có, nguồn transcript, adapter Mock API/LocalStorage và progressLogs; không tạo lại chúng.
3. Dùng nhánh `feature/video-exercises` từ `dev` nếu đúng quy ước nhóm và working tree an toàn. Không ghi đè file cùng tên đang được phát triển, không tự ý merge `main`.
4. Đưa `video-exercises.js` vào `js/modules/` hoặc vị trí theo quy ước sẵn có; đưa test vào thư mục tests và chỉnh đường dẫn import tương đối. Giữ phần UI trong controller hiện có. Tài liệu này có thể đặt tại `docs/features/`.
5. Mở module UI bằng `script type="module"` nếu trang chưa có cơ chế module. Không tải trực tiếp bằng `file://`; dùng dev server hiện có, hoặc server tĩnh local được nhóm chấp nhận. Không cài framework.

Ví dụ import nếu controller nằm cùng thư mục với thuật toán:

```js
import {
  normalizeTokens, alignDictation, makeCloze, gradeCloze, hintCloze
} from './video-exercises.js';
```

### 4.2 Contract adapter (tên minh họa, không phải API đã xác minh)

| Thành phần hiện có | Dữ liệu/khả năng cần ánh xạ |
| --- | --- |
| Video player | play/pause/seek, playCue(start,end), currentTime hoặc sự kiện clock, điều chỉnh tốc độ và lặp câu |
| Transcript | video/lesson ID, cue ID ổn định, start/end (đơn vị giây), text tiếng Anh, text tiếng Việt, IPA nếu có |
| UI controller | mode, selectedCueId, answers, trạng thái feedback, revealed, hintedIndices, isSubmitting |
| Auth/session | studentId hiện tại; đổi tài khoản phải hủy state cũ và tải dữ liệu đúng người |
| Mock API | get/upsert progressLogs theo khóa nghiệp vụ, lưu LocalStorage và xử lý lỗi |
| Dashboard | đọc tiến độ đã lưu, không tự tăng điểm khi chỉ tua video hoặc mở tab |

Ví dụ mapping **dữ liệu minh họa**, không phải yêu cầu đổi schema hiện có:

```js
const cue = {
  id: 'cue-007',
  start: 12.3,
  end: 15.1,
  textEn: 'We drink tea every morning.',
  textVi: 'Chúng tôi uống trà mỗi sáng.',
  clozeIndices: [2, 4]
};
```

Controller phải kiểm tra cue ID hợp lệ, `start >= 0`, `end > start`, timestamp hữu hạn, văn bản có token và chỉ số cloze hợp lệ. Lỗi dữ liệu: hiển thị thông báo, không chấm điểm, cho phép chuyển cue. Đơn vị thời gian/field thật cần lấy từ repo. Không biến đổi schema khi chỉ có thể ánh xạ qua adapter.

### 4.3 Dùng chung player clock, không tạo player thứ hai

- Giữ `clockCueId` (câu đang phát thực tế) và `practiceCueId` (câu người học đang làm bài) riêng nếu player có autoplay. Chúng thường trùng nhau, nhưng không tự đổi bài và mất nội dung đang nhập chỉ vì video chạy qua cue kế tiếp. Khi người học chọn câu mới, cập nhật `practiceCueId` và gọi adapter player hiện có.
- Nghe lại/lặp câu: truyền start/end của cue vào controller player. Dùng sự kiện thời gian hiện có để dừng/lặp tại cuối cue; không tạo vòng polling độc lập. Khi đổi video, tab, câu hoặc rời trang, dọn listener/loop cũ đúng theo lifecycle của player.
- Trước/sau: giữ danh sách cue theo thứ tự, vô hiệu hóa khi ở đầu/cuối; không suy ra ID từ index, dùng ID thật. Nếu có draft chưa gửi, lưu draft theo cue hoặc hỏi xác nhận theo quy tắc UI hiện có.
- Transcript song ngữ vẫn dùng player hiện có. Chế độ chính tả/điền từ không tự hiện câu gốc hoặc bản dịch làm lộ đáp án; người dùng được chủ động Reveal. Tắt vòng loop khi chuyển sang chế độ không cần loop.

### 4.4 UI Dictation

1. Chọn một cue hợp lệ, render ô nhập text và các nút Nghe lại, Check, Reveal, Retry, Previous, Next theo Design System LinguaFlow.
2. Nhấn Nghe lại gọi player adapter; không thay đổi điểm hay số lần thử.
3. Khi nhập, có thể dùng `normalizeTokens(input.value).length` để bật Check. Không hiển thị đáp án trước khi Check/Reveal.
4. Check: đọc cue hiện tại và input, gọi `alignDictation(cue.textEn, input.value)`; nếu `accuracy === null` thì báo lỗi dữ liệu. Hiển thị alignment theo `operations`, thêm nhãn văn bản cho lỗi đúng/sai/thừa/thiếu, không chỉ dùng màu. Làm tròn để hiển thị nhưng lưu điểm gốc.
5. Sau Check, lưu một lần thử hợp lệ; disable trong lúc lưu và chống ghi lặp khi nhấn nhiều lần.
6. Reveal: hiển thị câu gốc và đánh dấu lần luyện có hỗ trợ, không tự cho 100 điểm. Retry: reset input/feedback của lần hiện tại, giữ lịch sử; không thay đổi cue. Previous/Next: chuyển cue theo ID và khôi phục draft/trạng thái nếu có.

Ví dụ xử lý nút Check (hàm của controller, chưa phải mã đã tích hợp):

```js
function evaluateDictation(cue, typedText) {
  if (!normalizeTokens(typedText).length) return null;
  const result = alignDictation(cue.textEn, typedText);
  if (result.accuracy === null) throw new Error('Câu gốc không hợp lệ');
  return result;
}
```

### 4.5 UI Cloze

1. Khởi tạo `makeCloze(cue.textEn, cue.clozeIndices)` khi tải bài, giữ nguyên model khi render; dùng dữ liệu cue đã có phiên bản ổn định. Nếu không có ô, hiển thị trạng thái chưa có bài điền từ và nút chuyển câu.
2. Render theo `cloze.parts`, dùng `data-token-index` cho input blank. Không đưa đáp án vào `title`, placeholder, thuộc tính HTML hoặc lớp DOM ẩn. Dùng `textContent` và `createElement` thay vì nối nội dung người dùng/API vào `innerHTML`.
3. Mỗi lần nhập, cập nhật `answers[tokenIndex]`. `checkButton.disabled = !gradeCloze(cloze, answers).canCheck || isSubmitting;` Chỉ render feedback đúng/sai và điểm sau Check.
4. Hint: gọi `hintCloze(cloze, tokenIndex)`, hiển thị chữ đầu cạnh ô, cập nhật `hintedIndices` (Set hoặc mảng đã loại trùng) nếu theo dõi việc dùng gợi ý. Không sửa `answers`, không ghi lần thử, không đánh dấu hoàn thành.
5. Check: gọi `gradeCloze` lần cuối, chặn nếu `!canCheck`; render feedback, lưu một lần thử. Retry: xóa answers/feedback hiện tại, giữ lịch sử và danh sách ô trống. Có thể bắt đầu lượt mới với `hintedIndices` mới.
6. Skip: lưu sự kiện/trạng thái bỏ qua nếu cần, chuyển câu kế tiếp; không tạo điểm và không ghi hoàn thành. Nếu cue từng được hoàn thành, không ghi đè trạng thái hoàn thành tốt nhất bằng skipped. Cuối danh sách, báo đã tới câu cuối.

```js
// Minh họa controller cho một cue, không bao gồm DOM hoặc Mock API thật.
const model = makeCloze(cue.textEn, cue.clozeIndices);
const answers = {};
const hintedIndices = new Set();

function onInput(tokenIndex, value) {
  answers[tokenIndex] = value;
  return { canCheck: gradeCloze(model, answers).canCheck };
}
function onHint(tokenIndex) {
  const hint = hintCloze(model, tokenIndex);
  hintedIndices.add(tokenIndex);
  return hint; // Controller hiển thị hint.prefix, không gán vào answers.
}
function onCheck() {
  const grade = gradeCloze(model, answers);
  if (!grade.canCheck) return null;
  return { grade, hintedIndices: Array.from(hintedIndices) };
}
```

Không dùng ví dụ trên như toàn bộ UI. Ghép vào lifecycle/controller hiện có, khóa submit, lưu kết quả và xử lý sự kiện rời trang ở layer tích hợp.

### 4.6 Persistence qua Mock API/LocalStorage hiện có

Mọi lần lưu phải đi qua adapter của dự án. Thuật toán thuần không biết studentId, API, UI hoặc LocalStorage. Đề xuất một khóa logic ổn định `(studentId, lessonId, cueId, mode, curriculumVersion)` ánh xạ vào schema thật, không tạo kho lưu trữ song song. Nếu schema chưa hỗ trợ version, thống nhất cách đánh dấu transcript đã đổi trước khi dùng dữ liệu cũ. Mỗi bài dùng một trong `dictation` hoặc `cloze`.

Dữ liệu đề xuất: `studentId`, `lessonId`, `cueId`, `mode`, `curriculumVersion`, `status`, `attemptCount`, `lastAccuracy`, `bestAccuracy`, `hintedIndices`, `updatedAt`, `lastAttemptId`. Draft có thể lưu riêng trong cấu trúc hiện có hoặc trường được nhóm duyệt, không phải một thực thể bắt buộc mới. Chỉ lưu `lastAccuracy` khi đã Check hợp lệ. Hint không thêm điểm. Skip không làm tăng tỷ lệ hoàn thành. Khi hoàn thành theo chính sách đã duyệt, upsert theo khóa logic và tính số cue/mode hoàn thành duy nhất thay vì cộng số lần click.

| Hành động | Ghi dữ liệu |
| --- | --- |
| Input | Draft tùy chọn, không ghi điểm/lần thử |
| Hint | Cập nhật danh sách gợi ý của lượt hiện tại nếu cần |
| Check hợp lệ | Lưu lần thử + điểm gốc + trạng thái theo tiêu chí nhóm |
| Reveal | Đánh dấu assisted/revealed nếu cần, không ghi 100 điểm |
| Retry | Reset lượt nhập, giữ lịch sử/điểm cao nhất |
| Skip | Sự kiện bỏ qua hoặc trạng thái skipped, không giảm kết quả đã hoàn thành |
| Reload | Khôi phục theo đúng studentId, cueId, mode và phiên bản |

Chính sách hoàn thành do nhóm quyết định, ví dụ 100% hoặc ngưỡng đã công bố; module không tự gán `completed` theo điểm. Dùng khóa submit trong UI và `attemptId` duy nhất của lượt để tránh ghi hai lần cùng một lần thử. Khi lỗi lưu, giữ nội dung và trạng thái chưa lưu, cho Retry lưu cùng attemptId (không chấm lại/không tăng attempt). Khi đổi tài khoản, hủy tác vụ UI cũ và không ghi vào tài khoản mới. LocalStorage có thể hết dung lượng hoặc chứa JSON hỏng, phải có trạng thái lỗi, không âm thầm mất kết quả. Điểm từ frontend không phải nguồn chứng thực điểm thi chống gian lận; phù hợp bài tập lớn mô phỏng.

## 5. Thứ tự xây dựng CSE122 — P0 đến P6

| Giai đoạn | Inputs | Actions | Validation | Feedback | Persistence | Tests |
| --- | --- | --- | --- | --- | --- | --- |
| P0 Audit | Đề bài, repo, hành vi Studee nhóm quan sát | Kiểm kê màn hình, data model, luồng nghiệp vụ, dependency | Phạm vi BTL-07, ID, schema, quyền | Ghi rõ đã xác minh/chưa xác minh, điểm thiếu | Đặc tả, docs, prompt log | Đối chiếu yêu cầu và repo | 
| P1 Library/player/transcript | Video, kênh, từ khóa, cue, bản dịch | Tìm kiếm, lọc, tiếp tục, seek, loop, bật/tắt dịch, đồng bộ phụ đề | Video khả dụng, cue ID duy nhất, timestamp hợp lệ | Loading/empty/error, highlight câu, thông báo lỗi nhúng | Vị trí phát, video đã lưu, tiến độ từng người | Search/filter/resume, seek/loop, đồng bộ, mobile | 
| P2 Vocabulary/flashcard | Từ/cụm từ, context cue, dữ liệu từ điển | Tra từ, phát âm, lưu vào flashcard hiện có | Chuỗi hợp lệ, chống trùng, fallback API | Nghĩa, IPA, ví dụ, saved/error | Flashcards theo studentId và context | Bấm từ/cụm, lỗi mạng, trùng, reload | 
| P3 Dictation/cloze | Cue, text nhập, chỉ số từ trống | Nghe, Check, Hint, Reveal, Retry, Skip, chuyển câu | Chuẩn hóa, index hợp lệ, input đủ, cue có token | Alignment đúng/sai/thừa/thiếu, điểm, lỗi | Kết quả từng cue/mode, lịch sử, draft tùy chọn | 39 unit test + UI/persistence checklist bên dưới | 
| P4 Shadowing | Cue, audio mẫu, IPA, microphone | Từng câu/liên tục, nghe mẫu, thu âm, nghe lại | Quyền mic, giới hạn thời gian, browser support | Recording/processing/error, độ khớp văn bản tham khảo | Lần luyện, kết quả, trạng thái; audio chỉ lưu khi cần và được phép | Mic denied, stop, replay, chuyển mode, không có speech recognition | 
| P5 Mock conversation | Chủ đề, kịch bản, câu hỏi/đáp | Direct/turn-based, gửi text, giọng nói nếu có | Input không rỗng, disable Send khi rỗng/processing | Gợi ý, nhận xét, nhãn Mock AI, error/retry | Hội thoại theo student/video, lưu sau quyết định người dùng | Empty send, switching, lỗi, fallback text, accept/edit/reject | 
| P6 Integration/testing | P1–P5, dashboard, role/session | Tích hợp, kiểm thử E2E, sửa lỗi, ghi tài liệu | Không cộng trùng, đúng role, version dữ liệu | Dashboard chính xác, success/error/empty/disabled | Mock API/LocalStorage chung, nhật ký AI | Reload, tài khoản khác, mobile, mất dữ liệu, OBS demo | 

### Trình tự thực hiện cụ thể

1. **P0 (đã làm)**: chỉ cập nhật đặc tả P3 và tiêu chí nghiệm thu. Không khảo sát lại toàn bộ sản phẩm tham khảo.
2. **P1 (đã làm)**: xác minh contract của player/transcript khi tích hợp. Thư viện theo kênh, tìm kiếm, tiếp tục học. Desktop video trái, panel phải; mobile xếp dọc; giữ styling LinguaFlow. Không lập thêm player/timer.
3. **P2 (đang kiểm tra)**: chạy kiểm thử tra từ/cụm, bật tắt bản dịch, lưu flashcard, lỗi tra cứu, trùng dữ liệu, tải lại và tách người dùng. Sửa lỗi P2 trước khi bắt đầu tích hợp P3.
4. **P3**: chạy 39 unit test trong gói; review API và cách chấm; nối controller dictation; nối controller cloze; nối progress adapter; chạy checklist UI. Chỉ commit sau khi đã kiểm tra, không mở rộng sang P4.
5. **P4**: thêm Shadowing qua MediaRecorder/Web Speech API nếu phù hợp. Audio mẫu, IPA, câu đơn/liên tục, nghe lại. Khi browser không hỗ trợ hoặc người dùng từ chối mic, cho nghe mẫu và tự đánh giá/nhập văn bản. Chỉ gọi độ khớp transcript là phản hồi nội dung, không tuyên bố điểm phát âm chính xác. Nếu ghi âm, có giới hạn do nhóm quyết định, giải phóng mic khi đổi tab/rời trang.
6. **P5**: Mock AI theo curriculum và video. Direct có thể mô phỏng tương tác nhanh, turn-based theo từng lượt; không quảng cáo hội thoại realtime AI thật nếu chỉ dùng kịch bản. Fallback text, vô hiệu hóa Send khi rỗng hoặc đang xử lý. Luồng AI: Input -> Validation -> Processing -> Result -> Explanation -> Accept/Edit/Reject -> Save; có thao tác thủ công và lỗi/retry.
7. **P6**: kiểm thử đầu-cuối học viên, giảng viên và admin theo đề bài; tổng hợp tiến độ duy nhất; kiểm tra responsive, keyboard, trạng thái nghiệp vụ; bổ sung README, prompt log, AI usage report, OBS và PR. Đối chiếu milestone CSE122 (Mốc 1: 06/12/2026, Mốc 2: 20/12/2026, Mốc 3: 03/01/2027, Mốc 4: 15/01/2027; tất cả 23:59 theo thông tin nhóm). P0–P6 là giai đoạn kỹ thuật của module, không thay thế 4 mốc môn học.

## 6. Checklist nghiệm thu tích hợp P3 (chưa chạy trong repository)

- [ ] Chạy unit test: 39/39 pass, test được copy đúng đường dẫn.
- [ ] Dùng curriculum thật của LinguaFlow; cue invalid báo lỗi, không lưu điểm.
- [ ] Chính tả: khớp cả câu, sai/thừa/thiếu/từ lặp, câu nhập chưa đủ, dấu nháy cong và dấu câu; đúng công thức và hiển thị.
- [ ] Dictation: input rỗng vô hiệu hóa Check; nghe lại không mất chữ nhập; Reveal/Retry đúng hành vi; Prev/Next ở biên đúng.
- [ ] Cloze: index ổn định qua re-render/reload, từ lặp có input riêng; mọi ô rỗng/thiếu đều disable Check; đủ ô cho phép chấm; ô sai hiện đúng feedback.
- [ ] Hint chỉ hiện chữ đầu, không tự điền và không tăng điểm/lần thử; Skip chuyển câu, không tăng hoàn thành; không làm mất best score cũ.
- [ ] Player và clock duy nhất; không tự đổi bài do autoplay, chuyển tab không mất draft; cleanup loop/listener.
- [ ] Lưu điểm qua Mock API hiện có, lỗi lưu có thể retry, nhấn Check nhiều lần không nhân số attempt; reload đúng dữ liệu.
- [ ] Tiến độ tách theo studentId, mode và cue; thay curriculum version không dùng nhầm dữ liệu; dashboard không cộng trùng.
- [ ] Kiểm tra 1440px/768px/390px; trên mobile video ở trên panel; tab/keyboard và focus hợp lý; nhãn lỗi không dựa chỉ vào màu; console không có lỗi mới.
- [ ] Không sửa các màn hình/module không liên quan; P1/P2 vẫn chạy như trước.
- [ ] Ghi log prompt và báo cáo sử dụng AI, giải thích thuật toán cho thành viên nhóm.

### Test đã thực hiện và giới hạn

Đã chạy thành công 39 unit test trên Node.js v22.16.0. Các kiểm thử kiểm tra chuẩn hóa, căn chỉnh Levenshtein, trường hợp rỗng, từ thiếu/thừa/lặp, validation chỉ số, kết quả cloze chưa hoàn thành, gợi ý không thay đổi điểm và không mutate input. Chưa chạy kiểm thử UI, player, Mock API, LocalStorage hoặc trình duyệt trong repository thật vì không có bản repo ở lần bàn giao này. Không có ảnh/video Studee hoặc học liệu bên ngoài được sao chép vào gói. Thuật toán sử dụng JS ES2015, tokenizer dành cho tiếng Anh/chữ Latin; không thiết kế để tách từ trong ngôn ngữ không dùng chữ Latin. Điểm frontend chỉ dùng cho luyện tập. Quy tắc Check đợi đủ mọi ô, cách tính điểm, xử lý từ ghép có gạch nối, tiêu chí hoàn thành và chính sách Hint là các quyết định cần nhóm review trước khi merge.

## 7. Prompt ngắn để giao cho Codex review/tích hợp

> Đọc AGENTS.md, README, đặc tả module video, controller hiện có và 3 file P3 đính kèm. P0-P1 đã triển khai, P2 đang kiểm tra local. Chỉ bắt đầu tích hợp P3 khi P2 ổn định. Review 5 hàm và chạy `node --test video-exercises.test.mjs`; ghi nhận lỗi nếu có. Xác định adapter thật của player clock, transcript cue ID, Mock API/LocalStorage, studentId và progressLogs. Tích hợp dictation trước, cloze sau vào UI LinguaFlow hiện có; không tạo player mới, không tạo lại website, không đổi schema vô cớ, không thêm framework. Chạy checklist P3, kiểm tra regression P1/P2; ghi rõ điều đã chạy và điều chưa xác minh. Không tự làm P4–P6. Cập nhật `docs/prompts-log.md`, `docs/ai-usage-report.md` và tài liệu feature; ghi nguyên prompt thực tế nhận được. Dùng nhánh feature và Conventional Commit. Báo cáo file đã sửa, kết quả test, quyết định cần nhóm duyệt, cách giải thích trong OBS. Không tự merge main hay ghi đè phần việc chưa commit.

Commit tham khảo sau khi kiểm tra: `feat: add dictation and cloze exercise algorithms`. Việc chép/tích hợp/commit vào repository thật chưa thực hiện trong gói này. Khi Codex truy cập repo, nó phải ghi nhật ký prompt và report theo quy ước của nhóm, không tuyên bố đã ghi khi chưa thực hiện.

### Giải thích nhanh khi bảo vệ (5–10 phút)

- `normalizeTokens`: chuẩn hóa câu trước khi so sánh, tránh trừ điểm chỉ do chữ hoa hoặc dấu chấm.
- `alignDictation`: dùng ma trận quy hoạch động, mỗi bước sửa một từ; truy vết để chỉ ra thừa, thiếu, sai; điểm dựa trên số phép sửa tối thiểu.
- `makeCloze`: chỉ ẩn token tại chỉ số đã chọn; từ giống nhau vẫn có vị trí khác nhau.
- `gradeCloze`: so sánh từng ô, không cho nộp thiếu, tính phần trăm đúng.
- `hintCloze`: trả chữ đầu, không thay đổi đáp án hay điểm.
- Controller lo UI, player lo audio/video, adapter lo lưu trữ; hàm thuần dễ kiểm thử và tái sử dụng.
