function addHabit() {
  const input = document.getElementById('habitInput');
  const habitText = input.value;

  if (habitText === '')
    return;

  const li = document.createElement('li');
  li.className = 'list-group-item';

  const span = document.createElement('span');
  span.innerText = habitText;
  span.onclick = () => span.classList.toggle('completed');

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-danger btn-sm';
  deleteBtn.innerText = 'Delete';
  deleteBtn.onclick = () => li.remove();

  li.appendChild(span);
  li.appendChild(deleteBtn);

  document.getElementById('habitList').appendChild(li);
  input.value = '';
}