const tabsContainer = document.querySelector('.tabs');
const panelsContainer = document.querySelector('.panels');
 
let tabsData = [];
let tabCount = 0;
 
function createTab(title, content) {
  const index = tabCount++;
 
  const tab = document.createElement('button');
  tab.className = 'tab';
  tab.dataset.index = index;
  tab.textContent = title;
 
  const panel = document.createElement('div');
  panel.className = 'panel';
  panel.dataset.index = index;
  panel.textContent = content;
 
  tabsContainer.appendChild(tab);
  panelsContainer.appendChild(panel);
 
  tabsData.push({ tab, panel });
 
  if (tabsData.length === 1) {
    activateTab(index);
  }
}
 
function activateTab(index) {
  tabsData.forEach(item => {
    item.tab.classList.remove('active');
    item.panel.classList.remove('active');
  });

  const target = tabsData.find(
    item => item.tab.dataset.index == index
  );

  if (!target) return;

  target.tab.classList.add('active');
  target.panel.classList.add('active');
}
 
tabsContainer.addEventListener('click', (e) => {
  const clickedTab = e.target.closest('.tab');
  if (!clickedTab) return;

  const index = clickedTab.dataset.index;
  activateTab(index);
});
 
createTab("HTML", "HTML stands for HyperText Markup Language — the standard language used to define the structure and meaning of content on the web. It is the foundation of all websites, working alongside CSS for styling and JavaScript for interactivity");
createTab("CSS", "Cascading Style Sheets is a style sheet language used to control the presentation of HTML or XML documents. In computer science, especially in web development, CSS plays a crucial role in separating content from design, enabling cleaner code and easier maintenance");
createTab("JS", "JavaScript is a scripting or programming language that enables you to create dynamically updating content, control multimedia, animate images, and much more on web pages. It is a single-threaded, synchronous language widely used in web development, playing a crucial role in both front-end and back-end development");
