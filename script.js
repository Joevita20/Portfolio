const rotator = document.querySelector('[data-rotator]');
if (rotator) {
  const roles = [
    'AI Project Manager',
    'GenAI / Product Strategy',
    'ML / AI',
    'Data Analyst / Data Science / Data Engineering',
    'Business Analyst'
  ];
  let index = 0;
  setInterval(() => {
    index = (index + 1) % roles.length;
    rotator.textContent = roles[index];
  }, 2000);
}
