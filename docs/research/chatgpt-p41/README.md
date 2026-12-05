# LinguaFlow — P4.1 Sentence Recorder Engine

Bàn giao module độc lập cho Codex review, chưa tích hợp vào repository LinguaFlow.
P0–P3.1 đã tích hợp và 101 Node tests PASS theo báo cáo của nhóm. Không thay thế website, player, tiến độ hay curriculum hiện có.

## 1. Phạm vi và cấu trúc

- `sentence-recorder.js`: ES module, JavaScript ES6, không dependency, không DOM.
- `sentence-recorder.test.mjs`: test độc lập bằng `node:test`; fake browser APIs, fake clock và Blob thật của Node.
- `README.md`: hợp đồng API, state machine, tích hợp và giới hạn.
- `NEXT-TASK.md`: nhiệm vụ cụ thể Codex phải thực hiện sau khi nhận bàn giao.

Không có SpeechRecognition, tính điểm phát âm, truyền audio lên mạng, lưu Blob/URL trong LocalStorage hoặc tạo thêm video player. Bản ghi là dữ liệu tạm trong RAM và Object URL của trình duyệt.

## 2. Review và chạy test trước tích hợp

Giải nén vào thư mục staging riêng, mở Terminal tại thư mục đó:

```sh
node --version
node --test sentence-recorder.test.mjs
```

Môi trường đã kiểm thử độc lập: Node.js v22.16.0, **63/63 PASS**, 0 fail. Không cần `npm install`. Node 22 hỗ trợ phát hiện cú pháp ESM của file `.js` khi chưa có khai báo module type. Nếu repository đã khai báo CommonJS, Codex phải sử dụng cách import/test ESM hiện có (không tự ý đổi `type` toàn repo); cũng có thể kiểm thử bộ ZIP trong staging độc lập ngoài phạm vi package CommonJS. Điều chỉnh đường dẫn import khi chuyển test vào thư mục test của dự án.

Đây là unit tests với mock MediaRecorder/getUserMedia, không phải thử codec hoặc microphone thật. Dữ liệu Blob trong test là byte mẫu, không phải bản thu có thể nghe. Sau tích hợp bắt buộc chạy focused tests, toàn bộ regression tests hiện có và native-browser smoke test trên Cốc Cốc.

## 3. Hợp đồng API

```js
import { createSentenceRecorder } from './sentence-recorder.js';

const recorder = createSentenceRecorder({
  maxDurationMs: 30000,
  onChange(snapshot) {
    // Controller render snapshot. Không tạo player hoặc thu âm ở đây.
    // Không giữ Blob/snapshot lâu hơn vòng đời màn hình.
  }
});
```

Các method:

| Method | Return | Hành vi |
| --- | --- | --- |
| `start()` | `Promise<Snapshot>` | Chỉ gọi từ thao tác thu âm chủ động của người học. Yêu cầu audio-only, bắt đầu capture nếu hợp lệ. |
| `stop()` | `Promise<Snapshot>` | Đang thu: dừng và chờ kết quả. Đang xin quyền: hủy logic ngay. Đang stopping: dùng cùng Promise. Các trạng thái khác: không làm gì. |
| `reset()` | `Snapshot` | Hủy phiên hiện tại, bỏ dữ liệu chưa hoàn tất, revoke bản ghi trước, trở về idle. |
| `dispose()` | `Snapshot` | Hủy, giải phóng tất cả tài nguyên sở hữu và chuyển disposed vĩnh viễn. |
| `getState()` | `Snapshot` | Snapshot mới, không xin quyền hoặc khởi động thêm recorder. |

Shape của snapshot:

```js
{
  state: 'idle', // idle | requesting | recording | stopping | ready | error | disposed
  elapsedMs: 0,
  blob: null,    // Blob hợp lệ của bản ghi thành công gần nhất hoặc null
  url: null,     // Object URL do engine sở hữu hoặc null
  error: null    // hoặc { code: string, message: string, name?: string }
}
```

- `start()` resolve khi capture bắt đầu, lỗi hoặc bị hủy. Không phải Promise chờ toàn bộ phiên thu. `stop()` khi recording resolve khi có Blob cuối hoặc lỗi/hủy; không cần chờ quyền nếu đang requesting. Các lỗi vận hành thông thường không reject Promise; cấu hình sai throw đồng bộ khi tạo engine.
- `onChange` phát khi đổi trạng thái và định kỳ lúc recording; không tự phát snapshot idle lúc khởi tạo. `getState()` đọc snapshot ban đầu. Controller không cần tạo thêm timer chỉ để đếm thời gian.
- Khi có thao tác khác trong lúc await, snapshot resolve có thể thuộc một chuyển trạng thái đã xảy ra. Controller phải đọc `getState()` và kiểm tra context (student/lesson/cue/mode + generation) trước khi render hoặc thực hiện hành động tiếp theo.
- `elapsedMs` là thời gian của phiên thu hiện tại hoặc lần thu vừa kết thúc, không phải thời gian đã xem video. Khi giữ bản thu cũ trong lúc thu mới/lỗi, `blob`/`url` vẫn chỉ bản thu cũ, còn `elapsedMs` chỉ phiên mới. Không dùng elapsedMs làm điểm hoặc thời lượng credit.
- Snapshot là object mới, `error` được copy; Blob là dữ liệu immutable. Callback không được lưu lịch sử snapshot chứa Blob vô hạn. Engine cô lập exception từ onChange để lỗi render không làm rò microphone; controller tự xử lý/log lỗi giao diện của mình.

### Options và dependency injection

| Option | Mặc định / quy tắc |
| --- | --- |
| `mediaDevices` | `navigator.mediaDevices`; mock phải có getUserMedia(constraints) |
| `MediaRecorder` | Constructor native; mock hỗ trợ start/stop/state, event handler properties và tùy chọn isTypeSupported |
| `URL` | API native `createObjectURL` / `revokeObjectURL` |
| `now` | `performance.now()` nếu có, nếu không dùng Date.now(); inject clock monotonic, đơn vị ms |
| `setTimeout` / `clearTimeout` | Timer native; inject đồng bộ cùng clock |
| `maxDurationMs` | 30000; số hữu hạn >= 1, làm tròn xuống, clamp về tối đa 30000 |
| `tickMs` | 200; khoảng cập nhật elapsed, số hữu hạn >= 1 |
| `finalizeTimeoutMs` | 5000; thời gian chờ final data/stop sau khi mic đã tắt, không kéo dài capture |
| `onChange` | Hàm callback; mặc định no-op |

`Blob` dùng Blob native của trình duyệt/Node, không dựng blob giả trong engine.

## 4. State machine và an toàn bất đồng bộ

```text
idle/ready/error --start--> requesting --permission granted--> recording
                               |                               |
                               +--stop(cancel)--> idle/ready   +--stop/deadline--> stopping
                               |                                                       |
                               +--failure--> error                                    +--valid Blob--> ready
recording/stopping --failure--> error
any except disposed --reset--> idle
any --dispose--> disposed (terminal)
```

- Chỉ `start()` xin quyền `{ audio: true, video: false }`. Engine không thể tự xác minh trusted click vì không dùng DOM; controller phải gọi từ hành động người học, không gọi tự động khi load, chuyển cue hoặc restore progress.
- Double Start khi requesting chia sẻ Promise; khi recording/stopping không tạo request mới. Double Stop khi stopping chia sẻ Promise; stop sau ready/error là no-op.
- Mỗi phiên có object identity riêng. Mọi recorder event/timer kiểm tra phiên hiện hành. Cancel/dispose làm phiên cũ mất hiệu lực ngay; nếu getUserMedia chưa resolve thì không thể đóng hộp thoại quyền bằng API, nhưng mọi track trả về sau đó bị stop ngay, không tạo recorder.
- Sau cancel người dùng có thể chủ động Start mới; permission request cũ có thể vẫn tồn tại ở trình duyệt. Mỗi kết quả về muộn được xử lý độc lập. Chỉ dùng một engine đang hoạt động trong controller; engine không khóa microphone giữa các tab/instances khác nhau.
- Chọn MIME audio được `MediaRecorder.isTypeSupported()` xác nhận; nếu không có candidate hoặc probe không dùng được, gọi constructor native không truyền mimeType. Thử hỗ trợ Opus WebM, MP4, Opus Ogg và dạng audio WebM/Ogg. Không cố định codec của Blob; ưu tiên MIME thực tế từ chunk.
- Dừng capture trước khi notify stopping. Stop mọi track ngay sau yêu cầu recorder.stop(), vẫn giữ ondataavailable/onstop để nhận dữ liệu cuối. Watchdog dọn state nếu native stop event không đến. Với reset/dispose/error: gỡ handler/timer, dừng recorder nếu active, release tracks, bỏ chunk chưa hoàn tất. Không gọi lại stop của recorder đã inactive trong cleanup.
- Track `ended` là gián đoạn, chuyển error; mute tạm thời không được coi là kết thúc vĩnh viễn. Unexpected recorder stop cũng là lỗi thay vì đánh dấu hoàn thành.
- Không tạo URL cho Blob rỗng. Giữ clip thành công trước đó khi requesting/recording/stopping/error. Revoke URL cũ khi clip mới hợp lệ, khi reset hoặc dispose. Controller phải dừng preview và xóa `src` trước khi reset/dispose/thay context; không tự revoke URL engine đang sở hữu.

### Lỗi vận hành

| Code | Xử lý UI gợi ý |
| --- | --- |
| `UNSUPPORTED` | Hiển thị điều kiện HTTPS/localhost, tùy chọn luyện nói thủ công |
| `PERMISSION_DENIED` | Hướng dẫn bật quyền nếu người dùng muốn; không tự xin lại |
| `DEVICE_NOT_FOUND`, `DEVICE_UNAVAILABLE`, `MICROPHONE_ERROR` | Kiểm tra thiết bị, cho phép thử lại chủ động |
| `RECORDER_CONSTRUCTION_FAILED`, `RECORDER_START_FAILED`, `RECORDER_ERROR` | Báo lỗi codec/bộ ghi, thử trình duyệt khác hoặc luyện thủ công |
| `TRACK_ENDED`, `UNEXPECTED_STOP` | Báo gián đoạn, không ghi completion tự động |
| `RECORDER_STOP_FAILED`, `STOP_TIMEOUT`, `EMPTY_RECORDING`, `PREVIEW_FAILED` | Báo không có bản thu mới hợp lệ; có thể nghe bản cũ nếu tồn tại |

Hiển thị message bằng textContent; không đưa raw exception/device details vào UI hay progress. Giữ câu và IPA (từ curriculum nếu có) dù recorder error.

## 5. Adapter tích hợp vào controller hiện có

**Mẫu logic, không phải code thay thế controller:**

```js
// Controller đã có player, cue/index, current lesson/student và context generation.
// Tạo recorder một lần khi mount khu vực Shadowing.
const recorder = createSentenceRecorder({
  onChange: function (snapshot) {
    // Kiểm tra context/mount hiện tại rồi cập nhật nút và đồng hồ <= 30s.
    // Chỉ cho nghe preview khi ready hoặc error có url cũ, không ở busy state.
  }
});

// Trong handler click Record/Re-record (không gọi khi render):
function handleRecordClick() {
  // Dừng audio preview hiện tại qua controller trước khi gọi start().
  player.pause();
  return recorder.start();
}

// Trong handler Stop:
function handleStopClick() {
  return recorder.stop();
}

// Khi đổi cue/mode/lesson/student hoặc ẩn tab/trang, controller:
// 1. vô hiệu context cũ; 2. pause player và preview, xóa preview.src;
// 3. recorder.reset(); 4. cập nhật câu mới.
// Khi unmount: gỡ listener của controller, recorder.dispose().
```

- Không thêm MP4/YouTube player thứ hai. `player.seek(index)` và cơ chế phát câu mẫu/cue clock hiện có được tái sử dụng; không xây bộ timestamp riêng. Controller phải đảm bảo seek đúng active cue trước khi phát mẫu.
- Pause video trước khi Record và trước khi Play Preview; khi nghe mẫu, pause preview. Disable nghe mẫu/preview khi recording/requesting/stopping, hoặc hủy phiên trước khi phát theo UX đã thống nhất. Không tự phát lại video sau thu âm.
- Dùng phần tử audio preview do controller quản lý, lấy `snapshot.url`; không cần engine thao tác DOM. Dọn audio source và event listener khi đổi context. Trong khi re-record giữ URL cũ trong engine nhưng không cho phát để tránh thu lẫn âm thanh.
- Chủ động reset khi đổi cue, mode, lesson, student, tab học tập, visibility hidden, pagehide. Dispose khi unmount; nếu view mount lại thì tạo engine mới. Dừng player/preview và remove listener do controller tạo. Không yêu cầu microphone trên restore, load hoặc tab switch.
- Không ghi Blob, data URL, Object URL, raw audio bytes vào `videoProgress`, LocalStorage, `api.transaction`, server, console hay tài liệu. Chỉ có metadata completion thủ công nếu nhóm chọn, sau thao tác xác nhận rõ ràng. Tách theo student/lesson/cue/revision/mode, dùng transaction đọc bản mới nhất và merge giữ unknown fields. Nếu save fail, báo chưa lưu; retry idempotent theo cơ chế P3.1 hiện có. Không tự tăng learning credit khi Record/Stop/Replay/Retry/Hint/Reveal/Skip hoặc phát lặp giây đã học.

## 6. Handoff — Inputs / Outputs / Validation / Cleanup / Tests / Limits

- **Inputs:** thao tác chủ động, media APIs, cấu hình duration/callback; cue ID, player và student context do controller cung cấp, không nằm trong engine.
- **Outputs:** snapshot state/elapsed/blob/url/error, Blob tạm và Object URL; không phát sinh điểm, không sửa data schema.
- **Validation:** audio-only, có track sống, hỗ trợ recorder/URL, MIME support probe, không chấp nhận blob rỗng, duration <= 30 giây ở logical clock; chặn Start/Stop trùng.
- **Cleanup:** dừng tất cả track sở hữu, gỡ recorder handlers/track listeners/timers, bỏ chunk cũ, revoke URL khi thay/reset/dispose, release stream cấp quyền muộn; controller vẫn phải gỡ các listener của chính nó.
- **Tests:** 63/63 unit tests độc lập đã chạy Node v22.16.0. Gồm lỗi quyền/thiết bị/codec/URL, timer, race, reentrant callback, dữ liệu cuối, track interruption, URL lifecycle. Chưa chạy cùng 101 test repo hay trên microphone thật.
- **Limits:** browser cần secure context (HTTPS/localhost) và quyền microphone; codec tùy trình duyệt. Native permission prompt không có API cancel chung. JS timer có thể bị throttled hoặc bị main thread block: engine clamp cấu hình và đồng hồ UI ở <= 30000, gọi stop ngay khi deadline callback được xử lý, nhưng không thể đảm bảo file mã hóa có duration vật lý chính xác tuyệt đối <=30s trong mọi tình huống. Không giả vờ đã trim audio. Controller phải cancel khi page hidden/exit, và smoke test thời lượng thực. Nếu yêu cầu cắt cứng theo sample, cần thiết kế audio pipeline khác ngoài P4.1. Engine không thể đảm bảo thiết bị vật lý tắt nếu một tab/ứng dụng khác cũng dùng mic. Không đánh giá nội dung hoặc phát âm.

### Nguồn tham khảo công khai

- MDN MediaRecorder: https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder
- MDN stop/dataavailable: https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/stop ; https://developer.mozilla.org/en-US/docs/Web/API/MediaRecorder/dataavailable_event
- MDN ended/stop track: https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack/ended_event ; https://developer.mozilla.org/en-US/docs/Web/API/MediaStreamTrack/stop
- MDN getUserMedia: https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia

Xem `NEXT-TASK.md` để giao Codex công việc tích hợp cụ thể. Không chạy sang P4.2/P5 trước khi P4.1 được nghiệm thu.
