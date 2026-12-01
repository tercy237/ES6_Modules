// 1st, 2nd, 3rd, 4th ... 11th, 12th, 13th ... 21st
const ordinal = (day) => {
  if (day >= 11 && day <= 13) return `${day}th`;
  const suffix = { 1: 'st', 2: 'nd', 3: 'rd' }[day % 10] || 'th';
  return `${day}${suffix}`;
};

// For example: December 1st 2026, 2:05:09 pm
const formatDateTime = (now) => {
  const month = now.toLocaleString('en-US', { month: 'long' });
  const time = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).toLowerCase();

  return `${month} ${ordinal(now.getDate())} ${now.getFullYear()}, ${time}`;
};

const startClock = (element) => {
  const update = () => {
    element.textContent = formatDateTime(new Date());
  };

  update();
  return setInterval(update, 1000);
};

export { ordinal, formatDateTime };
export default startClock;