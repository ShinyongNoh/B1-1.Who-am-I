const body = document.body;
const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');
const siteHeader = document.querySelector('.site-header');
const themeToggle = document.querySelector('.theme-toggle');
const backToTop = document.querySelector('.back-to-top');
const projectList = document.querySelector('#project-list');
const projectFilters = document.querySelector('#project-filters');
const projectStatus = document.querySelector('.project-status');
const contactForm = document.querySelector('.contact-form');
const formMessage = document.querySelector('.form-message');
const formFields = contactForm.querySelectorAll('input, textarea');
const githubApiUrl = 'https://api.github.com/users/ShinyongNoh/repos';

const state = {
  theme: localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light',
  projects: [],
  projectsStatus: 'loading',
  projectsMessage: '로딩 중...',
  filter: 'all',
  form: {
    isValid: false,
    message: '',
    isSuccess: false,
  },
};

const renderTheme = () => {
  const isDark = state.theme === 'dark';

  body.dataset.theme = state.theme;
  themeToggle.setAttribute('aria-pressed', String(isDark));
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드 켜기' : '다크 모드 켜기');
  themeToggle.querySelector('.theme-label').textContent = isDark ? 'Light' : 'Dark';
};

const setTheme = (theme) => {
  state.theme = theme;
  localStorage.setItem('portfolio-theme', state.theme);
  renderTheme();
};

const renderProjectStatus = () => {
  const { projectsStatus, projectsMessage } = state;
  const retryButton = projectsStatus === 'error'
    ? '<button class="retry-button" type="button">다시 시도</button>'
    : '';

  projectStatus.className = `project-status is-${projectsStatus}`;
  projectStatus.innerHTML = projectsStatus === 'loading'
    ? '<span class="loading-spinner" aria-hidden="true"></span><span class="status-text">로딩 중...</span>'
    : `<span class="status-text">${projectsMessage}</span>${retryButton}`;

  if (retryButton) {
    projectStatus.querySelector('.retry-button').addEventListener('click', loadProjects);
  }
};

const setProjectStatus = (status, message = '') => {
  state.projectsStatus = status;
  state.projectsMessage = message;
  renderProjectStatus();
};

const getFilterLanguages = () => [...new Set(
  state.projects.map(({ language }) => language).filter(Boolean)
)].sort((a, b) => a.localeCompare(b));

const renderFilters = () => {
  const languages = getFilterLanguages();

  projectFilters.hidden = !languages.length;

  if (!languages.length) {
    projectFilters.innerHTML = '';
    return;
  }

  projectFilters.innerHTML = [
    { value: 'all', label: 'All' },
    ...languages.map((language) => ({ value: language, label: language })),
  ]
    .map(({ value, label }) => {
      const isActive = state.filter === value;

      return `
        <button class="project-filter${isActive ? ' is-active' : ''}" type="button" data-filter="${value}" aria-pressed="${isActive}">
          ${label}
        </button>`;
    })
    .join('');
};

const renderProjects = () => {
  const visibleProjects = state.filter === 'all'
    ? state.projects
    : state.projects.filter(({ language }) => language === state.filter);

  projectList.innerHTML = visibleProjects
    .map(({ language, name, description, html_url: htmlUrl }) => `
      <article class="project-card">
        <span class="project-type">${language || 'PROJECT'}</span>
        <h3>${name}</h3>
        <p>${description || '설명이 등록되지 않은 저장소입니다.'}</p>
        <a class="project-link" href="${htmlUrl}" target="_blank" rel="noreferrer">
          GitHub에서 보기 ↗
        </a>
      </article>`)
    .join('');
};

const loadProjects = async () => {
  setProjectStatus('loading');

  try {
    const response = await fetch(`${githubApiUrl}?sort=updated&per_page=12`);

    if (!response.ok) {
      throw new Error('GitHub API 요청에 실패했습니다.');
    }

    const repositories = await response.json();
    state.projects = repositories.filter(({ fork }) => !fork);
    state.filter = 'all';

    if (!state.projects.length) {
      setProjectStatus('empty', '표시할 프로젝트가 없습니다.');
      return;
    }

    renderFilters();
    renderProjects();
    setProjectStatus('ready');
  } catch (error) {
    setProjectStatus('error', '프로젝트를 불러올 수 없습니다.');
  }
};

const renderFormMessage = () => {
  formMessage.textContent = state.form.message;
  formMessage.classList.toggle('is-success', state.form.isSuccess);
};

const updateFormState = () => {
  state.form.isValid = contactForm.checkValidity();
  state.form.message = state.form.isValid ? '' : '이름, 이메일, 메시지를 모두 올바르게 입력해주세요.';
  state.form.isSuccess = false;
  renderFormMessage();
};

renderTheme();
renderProjectStatus();
loadProjects();

menuToggle.addEventListener('click', () => {
  const isOpen = siteNav.classList.toggle('active');

  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
});

siteNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', (event) => {
    const target = document.querySelector(link.getAttribute('href'));

    event.preventDefault();
    siteNav.classList.remove('active');
    target?.scrollIntoView({ behavior: 'smooth' });
  });
});

themeToggle.addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

projectFilters.addEventListener('click', (event) => {
  const button = event.target.closest('.project-filter');

  if (!button || button.dataset.filter === state.filter) {
    return;
  }

  state.filter = button.dataset.filter;
  renderFilters();
  renderProjects();
});

const observer = new IntersectionObserver(
  (entries) => entries.forEach((entry) => {
    entry.target.classList.toggle('is-visible', entry.isIntersecting);

    if (entry.isIntersecting) {
      observer.unobserve(entry.target);
    }
  }),
  { threshold: 0.2 }
);

document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));

window.addEventListener('scroll', () => {
  backToTop.classList.toggle('is-visible', window.scrollY > 300);
  siteHeader.classList.toggle('scrolled', window.scrollY > 60);
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateFormState();

  if (!state.form.isValid) {
    contactForm.reportValidity();
    return;
  }

  state.form.message = '입력하신 내용을 확인했습니다. 실제 전송 기능은 추후 연결할 수 있습니다.';
  state.form.isSuccess = true;
  renderFormMessage();
  contactForm.reset();
});

formFields.forEach((field) => {
  field.addEventListener('input', updateFormState);
});
