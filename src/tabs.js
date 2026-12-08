/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const totalTask = tasks.length;
  const tasksDone = tasks.filter(t => t.done === true).length;
  const tasksActive = totalTask - tasksDone;
  const selected = typeof current === 'string' ? current.trim().toLowerCase() : 'all';

  if (selected === 'active') {
    return `Tất cả (${totalTask}) · [Đang làm (${tasksActive})] · Đã xong (${tasksDone})`;
  }
  if (selected === 'done') {
    return `Tất cả (${totalTask}) · Đang làm (${tasksActive}) · [Đã xong (${tasksDone})]`;
  }
  return `[Tất cả (${totalTask})] · Đang làm (${tasksActive}) · Đã xong (${tasksDone})`;
}
module.exports = { renderTabs };
