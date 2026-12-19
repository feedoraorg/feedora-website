// The only script: a Copy button on each code block. Without it, the code stays selectable text.
if (navigator.clipboard) {
  const status = document.createElement('p');
  status.className = 'visually-hidden';
  status.setAttribute('role', 'status');
  document.body.append(status);
  for (const pre of document.querySelectorAll('.prose pre')) {
    const wrapper = document.createElement('div');
    wrapper.className = 'code';
    pre.tabIndex = 0;
    pre.before(wrapper);
    wrapper.append(pre);
  }
  for (const block of document.querySelectorAll('.code')) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(block.querySelector('code').textContent);
        button.textContent = status.textContent = 'Copied';
      } catch {
        status.textContent = 'Copy failed: select the text instead';
      }
      setTimeout(() => { button.textContent = 'Copy'; status.textContent = ''; }, 2000);
    });
    block.append(button);
  }
}
  
