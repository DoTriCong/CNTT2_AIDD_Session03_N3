// ===== Mã nền (có sẵn, KHÔNG sửa) =====
// Bản lưu báo cáo chung (Nam ghi trước khi giao việc) và báo cáo chạy lại sau khi agent làm, để chạy thử: node script.js
// Bản chạy lại được chép từ máy Windows nên mỗi dòng kết thúc bằng \r\n.
const savedSample = 'Báo cáo tuần đến 11/12/2026\nTổng số việc: 7\nĐã xong: 1\nQuá hạn: 4\nViệc trễ theo người:\n- Nam: 2\n- An: 1\n- Bình: 0\n- Hà: 0\n- Chưa giao: 1\nSắp đến hạn (thứ Bảy – thứ Hai):\n- Chuẩn bị demo · Bình · 14/12\n';
const currentSample = 'Báo cáo tuần đến 11/12/2026\r\nTổng số việc: 7\r\nĐã xong: 1\r\nQuá hạn: 4\r\nViệc trễ theo người:\r\n- Nam: 2\r\n- An: 1\r\n- Chưa giao: 1\r\nSắp đến hạn (thứ Bảy – thứ Hai):\r\n- Chuẩn bị demo · Bình · 14/12\r\n';
// ===== HẾT MÃ NỀN =====

// ===== BÀI LÀM: N3. Hàm so với bản lưu =====
// compareReport(saved, current)
//   Đầu vào: saved - nội dung bản lưu; current - báo cáo vừa chạy (chuỗi nhiều dòng).
//   Đầu ra:  { same, firstDiff, missing, extra } theo quy tắc trong đề.
function compareReport(saved, current) {
  // Remove BOM if present
  const bom = '\uFEFF';
  let savedClean = saved.startsWith(bom) ? saved.slice(1) : saved;
  let currentClean = current.startsWith(bom) ? current.slice(1) : current;

  // Convert \r\n to \n
  savedClean = savedClean.replace(/\r\n/g, '\n');
  currentClean = currentClean.replace(/\r\n/g, '\n');

  // Remove trailing empty lines
  savedClean = savedClean.replace(/\n+$/, '');
  currentClean = currentClean.replace(/\n+$/, '');

  // Split into lines (empty clean string should give empty array)
  const savedLines = savedClean === '' ? [] : savedClean.split('\n');
  const currentLines = currentClean === '' ? [] : currentClean.split('\n');

  // Find first difference
  let firstDiff = null;
  const maxLen = Math.max(savedLines.length, currentLines.length);
  for (let i = 0; i < maxLen; i++) {
    if (savedLines[i] !== currentLines[i]) {
      firstDiff = i + 1;
      break;
    }
  }

  // Check if same
  const same = firstDiff === null;

  // Find missing lines (in saved but not in current, preserving order and duplicates)
  const missing = [];
  const currentCopy = [...currentLines];
  for (const line of savedLines) {
    const idx = currentCopy.indexOf(line);
    if (idx === -1) {
      missing.push(line);
    } else {
      currentCopy.splice(idx, 1);
    }
  }

  // Find extra lines (in current but not in saved, preserving order and duplicates)
  const extra = [];
  const savedCopy = [...savedLines];
  for (const line of currentLines) {
    const idx = savedCopy.indexOf(line);
    if (idx === -1) {
      extra.push(line);
    } else {
      savedCopy.splice(idx, 1);
    }
  }

  return { same, firstDiff, missing, extra };
}

module.exports = { savedSample, currentSample, compareReport };

if (require.main === module) {
  console.log(compareReport(savedSample, currentSample));
}
