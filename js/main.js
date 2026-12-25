(function () {
  'use strict';

  document.getElementById('year').textContent = new Date().getFullYear();

  // Payment simulation
  var checks = {
    twice: {
      title: 'Tap Pay twice',
      steps: [['First tap', 'payment sent'], ['Second tap', 'same payment, ignored'], ['Balance', 'Rp 350.000']],
      result: 'Charged once'
    },
    tabs: {
      title: 'Delete it from an old tab',
      steps: [['Tab 1', 'payment submitted'], ['Tab 2, out of date', 'asks to delete it'], ['Payment record', 'still there']],
      result: 'Delete refused'
    },
    offline: {
      title: 'Cut the connection',
      steps: [['Payment', 'sent, no reply'], ['Status check', 'payment failed'], ['Balance', 'Rp 500.000']],
      result: 'No money lost'
    }
  };
  var log = document.getElementById('log');
  var tried = { twice: true };

  function el(tag, text, className) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function pair(tag, left, right, leftTag, className) {
    var node = el(tag, '', className);
    node.append(el(leftTag, left), el('span', right));
    return node;
  }

  function press(buttons, active) {
    buttons.forEach(function (button) {
      button.setAttribute('aria-pressed', String(button === active));
    });
  }

  var checkButtons = document.querySelectorAll('[data-check]');
  checkButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      var check = checks[button.dataset.check];
      var list = el('ol');
      check.steps.forEach(function (step) { list.append(pair('li', step[0], step[1], 'span')); });
      log.replaceChildren(
        pair('p', check.title, 'Rp 150.000', 'b', 'log-title'),
        list,
        el('p', check.result, 'log-result')
      );
      log.parentNode.classList.add('run');
      press(checkButtons, button);

      tried[button.dataset.check] = true;
      var count = Object.keys(tried).length;
      document.getElementById('count').textContent =
        count === 3 ? 'All 3 checks passed' : count + ' of 3 checks tried';
      document.getElementById('done').hidden = count < 3;
    });
  });

  // Demo videos load only when asked for; the Drive link below stays as the fallback
  document.querySelectorAll('.demo').forEach(function (demo) {
    var play = el('button', demo.dataset.label, 'play');
    play.type = 'button';
    play.addEventListener('click', function () {
      var frame = el('iframe');
      frame.src = demo.dataset.embed;
      frame.title = demo.dataset.title;
      frame.allow = 'autoplay; encrypted-media; fullscreen';
      frame.referrerPolicy = 'origin';
      demo.replaceChildren(frame);
      frame.focus();
    });
    demo.append(play);
  });

  // Tool picker
  var picker = document.getElementById('picker');
  var tools = picker.querySelector('.tools');
  var slips = Array.from(document.querySelectorAll('[data-tools]'));
  var used = slips.map(function (slip) { return slip.dataset.tools.split(', '); });

  function pick(button) {
    var tool = button && button.textContent;
    press(tools.childNodes, button);
    slips.forEach(function (slip, i) { slip.classList.toggle('used', used[i].includes(tool)); });
  }

  new Set(used.flat()).forEach(function (tool) {
    var button = el('button', tool);
    button.type = 'button';
    button.addEventListener('click', function () {
      pick(button.getAttribute('aria-pressed') === 'true' ? null : button);
    });
    tools.append(button);
  });
  pick(tools.firstChild);
  picker.hidden = false;
})();
