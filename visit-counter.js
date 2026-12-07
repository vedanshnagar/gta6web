'use strict';

const visitCounter = (() => {
  const footer = document.getElementById('cinema-footer');
  return {
    show() { if (footer) footer.hidden = false; },
    hide() { if (footer) footer.hidden = true; }
  };
})();