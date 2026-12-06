(() => {
  'use strict';
  const { experience } = window.PORTFOLIO;
  const projectOrder = ['eodilog', 'fit', 'safy', 'sqlp', 'galsu'];
  const projects = [...window.PORTFOLIO.projects].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id));
  const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Escape source text first; highlighting never interprets content as markup.
  const highlight = (value, phrases) => {
    let text = escape(value);
    phrases.forEach((phrase) => {
      const safe = escape(phrase);
      if (safe) text = text.replace(safe, `<mark class="text-highlight">${safe}</mark>`);
    });
    return text;
  };
  const contributionHighlights = {
    eodilog: ['백엔드 API 연동과 실기기 검증'],
    fit: ['수집·정제·Spark 분산 파싱·PostgreSQL 적재·검증'],
    safy: ['공통 구조를 설계', '시민 앱 전체 API 연동'],
    sqlp: ['프론트엔드를 담당', '취약 개념 시각화'],
    galsu: ['프론트엔드와 서비스 기획']
  };
  const highlightResult = (value) => highlight(value, [value.split(' · ')[0]]);
  const tags = (items) => `<div class="tags">${items.map((tag) => `<span>${escape(tag)}</span>`).join('')}</div>`;
  const awardIcon = '<svg class="award-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3h10v7a5 5 0 0 1-10 0V3Z"/><path d="M7 5H4v3a4 4 0 0 0 4 4M17 5h3v3a4 4 0 0 1-4 4M12 15v4m-4 2h8m-9 0h10"/></svg>';
  const projectList = document.querySelector('#project-list');
  projectList.innerHTML = projects.map((project, index) => `<button type="button" class="folder-tab" role="tab" id="tab-${project.id}" data-project="${project.id}" aria-selected="false" aria-controls="project-panel" tabindex="-1"><span class="tab-number">0${index + 1}</span><span>${escape(project.name)}</span></button>`).join('');
  const overview = window.PORTFOLIO.experienceOverview;
  const disclosure = (title, items) => `<details class="case-details"><summary><span>상세 내용 보기 · ${escape(title)}</span><span class="expand" aria-hidden="true"></span></summary><ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul></details>`;
  document.querySelector('.experience-meta .tags').innerHTML = overview.tools.map((tool) => `<span>${escape(tool)}</span>`).join('');
  document.querySelector('.experience-content .section-lead').textContent = overview.intro;
  document.querySelector('#experience-list').innerHTML = `<div class="intern-intro" aria-label="핵심 역량">${tags(overview.competencies)}</div>
    ${experience.map((item) => `<section class="intern-case"><h3>${escape(item.title)}</h3><p class="case-skills">${escape(item.skills)}</p><p>${escape(item.body)}</p><p class="case-result">${highlightResult(item.result)}</p>${disclosure(item.detailTitle, item.details)}</section>`).join('')}
    <section class="intern-extra"><h3>추가 업무</h3><p>${escape(overview.extraTitle)}</p>${disclosure('그 밖의 담당 업무', overview.extraDetails)}</section>`;

  const dialog = document.querySelector('#project-panel');
  const dialogContent = document.querySelector('#dialog-content');
  // Screen stories share the image viewer, with layouts suited to mobile and web captures.
  const screenNames = ['지도 홈', '장소 추출', '사진 정리', '공동 경비', '여행 기록', '사진 장소 연결'];
  const hasStory = (project) => ['eodilog', 'fit', 'safy', 'sqlp', 'galsu'].includes(project.id);
  const screenName = (project, index) => project.images[index].title || screenNames[index];
  const screenFigure = (project, index) => {
    const img = project.images[index];
    return `<figure class="story-screen"><button class="screen-zoom" data-screen="${index}" aria-label="${escape(screenName(project, index))} 화면 크게 보기"><img src="${img.src}" alt="${escape(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy"><span class="zoom-label" aria-hidden="true">크게 보기 ↗</span></button><figcaption><strong>${escape(screenName(project, index))}</strong></figcaption></figure>`;
  };
  const fitIntro = (project) => `<section class="story-overview fit-overview"><div class="story-overview-heading"><p class="eyebrow">FROM COMPANY TO CAREER</p><h3>기업을 이해하고,<br>나의 지원을 준비하기</h3><p>공시 기반 기업 분석부터 자기소개서·면접 준비까지.</p></div>${screenFigure(project, 0)}<ol class="fit-service-steps"><li><span>01</span>기업 분석</li><li><span>02</span>자기소개서 검토</li><li><span>03</span>모의 면접</li></ol></section>`;
  const galsuIntro = (project) => `<section class="story-overview fit-overview"><div class="story-overview-heading"><p class="eyebrow">A ROUTE FOR EVERYONE</p><h3>가고 싶은 곳까지,<br>나에게 맞는 길로</h3><p>이동 조건을 고르고, 장소와 동선을 함께 살펴봅니다.</p></div>${screenFigure(project, 0)}</section>`;
  const galsuCaseMedia = (project, index) => `<div class="fit-case-media">${(index === 0 ? [1, 2] : index === 1 ? [3] : [4]).map(i => screenFigure(project, i)).join('')}</div>`;
  const sqlpIntro = (project) => `<section class="story-overview fit-overview"><div class="story-overview-heading"><p class="eyebrow">UNDERSTAND, REVIEW, GROW</p><h3>풀이를 넘어 이해로,<br>이해에서 다음 복습으로</h3><p>분석 결과를 기록하고, 취약 개념을 찾아 함께 복습합니다.</p></div>${screenFigure(project, 0)}</section>`;
  const sqlpCaseMedia = (project, index) => `<div class="fit-case-media">${(index === 0 ? [1] : index === 1 ? [2, 3] : [4]).map(i => screenFigure(project, i)).join('')}</div>`;
  const safyIntro = (project) => `<section class="story-overview"><div class="story-overview-heading"><p class="eyebrow">SAFE AREA FOR YOU</p><h3>시민의 제보에서,<br>관리자의 대응까지</h3><p>지역 상황을 확인하고, 현장을 전하고, 함께 대응합니다.</p></div><div class="safy-pair">${[0, 1].map(i => screenFigure(project, i)).join('')}</div></section>`;
  const safyCaseMedia = (project, index) => index === 0
    ? `<div class="story-case-media">${screenFigure(project, 2)}</div>`
    : index === 1
      ? `<div class="safy-pair safy-comparison">${[3, 4].map(i => screenFigure(project, i)).join('')}</div>`
      : `<div class="fit-case-media">${screenFigure(project, 5)}</div>`;
  const fitCaseMedia = (project, index) => {
    if (index === 0) return `<figure class="fit-pipeline"><ol><li><span>01 · 수집</span><strong>DART API·원문</strong></li><li><span>02 · 처리</span><strong>정제·Spark 파싱</strong></li><li><span>03 · 검증·적재</span><strong>시드 → PostgreSQL</strong></li><li><span>04 · 전달</span><strong>API → 기업 분석</strong></li></ol><figcaption>공시 데이터가 서비스 화면에 전달되는 흐름</figcaption></figure>`;
    return `<div class="fit-case-media">${screenFigure(project, index === 1 ? 2 : 1)}</div>`;
  };
  const fitFrontend = (project) => `<section class="frontend-contribution fit-frontend"><p class="eyebrow">FRONTEND CONTRIBUTION</p><h3>${escape(project.frontend.title)}</h3><p>${escape(project.frontend.body)}</p><div class="fit-frontend-examples">${project.frontend.items.map((item, i) => `<div class="fit-frontend-example"><p>${escape(item)}</p>${screenFigure(project, [3, 4, 5][i])}</div>`).join('')}</div></section>`;
  const storyIntro = (project) => `<section class="story-overview"><div class="story-overview-heading"><p class="eyebrow">A JOURNEY TOGETHER</p><h3>함께 준비하고,<br>하나의 여행으로 기록하기</h3><p>장소를 모으고, 사진을 정리하고,<br>함께한 여행을 기록으로 남깁니다.</p></div><div class="story-preview">${[0, 2, 4].map((i) => screenFigure(project, i)).join('')}</div></section>`;
  const screenGallery = (project) => `<div class="phone-carousel ${project.images.some(img => img.width > img.height) ? 'has-landscape' : ''} ${project.images.some(img => img.height >= img.width) ? 'has-portrait' : ''}" role="region" aria-roledescription="슬라이드 갤러리" aria-label="${escape(project.name)} 서비스 화면"><div class="phone-carousel-stage">${project.images.map((img, index) => `<div class="carousel-slide ${img.width > img.height ? 'is-landscape' : ''}" style="--image-ratio:${img.width} / ${img.height}" data-slide="${index}" aria-hidden="true"><button type="button" class="carousel-screen" tabindex="-1" aria-label="${escape(screenName(project, index))} 화면 크게 보기"><img src="${img.src}" alt="${escape(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy"><span class="carousel-zoom-hint" aria-hidden="true">크게 보기 ↗</span></button></div>`).join('')}<button type="button" class="carousel-arrow carousel-prev" data-carousel-step="-1" aria-label="이전 서비스 화면">←</button><button type="button" class="carousel-arrow carousel-next" data-carousel-step="1" aria-label="다음 서비스 화면">→</button></div><p class="carousel-caption" aria-live="polite" aria-atomic="true"><strong data-carousel-name></strong><span data-carousel-position></span></p></div>`;
  const storyGallery = (project) => `<section class="story-gallery-section"><div class="story-gallery-heading"><h3>화면 모아보기</h3><span>${project.images.length} SCREENS</span></div><p>${project.id === 'galsu' ? '이동 조건부터 장소 탐색·경로 미리보기까지 살펴보세요.' : project.id === 'sqlp' ? '분석 등록부터 이해도 비교와 복습까지, 학습 화면을 살펴보세요.' : project.id === 'safy' ? '시민의 제보와 관리자의 대응 화면을 살펴보세요.' : project.id === 'fit' ? '기업 탐색부터 지원 준비까지, 서비스 화면을 살펴보세요.' : '여행 준비부터 기록까지, 구현한 화면을 살펴보세요.'}</p>${screenGallery(project)}<p class="story-note">화면에는 시연용 데이터가 포함되어 있습니다.</p></section>`;
  const imageViewer = document.createElement('dialog');
  imageViewer.className = 'image-viewer';
  imageViewer.setAttribute('aria-label', '서비스 화면 확대 보기');
  imageViewer.innerHTML = '<div class="image-viewer-toolbar"><span id="image-position" aria-live="polite"></span><button type="button" data-image-close aria-label="확대 화면 닫기">닫기 ×</button></div><figure><img id="image-full" alt=""><figcaption id="image-caption"></figcaption></figure><div class="image-viewer-nav"><button type="button" data-image-prev aria-label="이전 이미지">← 이전</button><button type="button" data-image-next aria-label="다음 이미지">다음 →</button></div>';
  document.body.append(imageViewer);
  let activeProject, activeImage = 0, imageTrigger;
  let galleryIndex = 0;
  const updateGallery = (index) => {
    const gallery = dialogContent.querySelector('.phone-carousel');
    if (!gallery) return;
    const count = activeProject.images.length;
    galleryIndex = ((index % count) + count) % count;
    gallery.querySelectorAll('[data-slide]').forEach((slide, i) => {
      const position = ((i - galleryIndex + count + Math.floor(count / 2)) % count) - Math.floor(count / 2);
      const current = position === 0;
      slide.style.setProperty('--position', position);
      slide.style.setProperty('--scale', current ? '1' : '.52');
      slide.classList.toggle('is-current', current);
      slide.classList.toggle('is-neighbor', Math.abs(position) === 1);
      slide.setAttribute('aria-hidden', String(!current));
      const button = slide.querySelector('button');
      button.tabIndex = current ? 0 : -1;
      if (current) button.dataset.screen = String(i);
      else button.removeAttribute('data-screen');
    });
    gallery.querySelector('[data-carousel-name]').textContent = screenName(activeProject, galleryIndex);
    gallery.querySelector('[data-carousel-position]').textContent = `${galleryIndex + 1} / ${count}`;
  };
  dialogContent.addEventListener('click', (event) => {
    const arrow = event.target.closest('[data-carousel-step]');
    if (arrow) updateGallery(galleryIndex + Number(arrow.dataset.carouselStep));
  });
  dialogContent.addEventListener('keydown', (event) => {
    if (!event.target.closest('.phone-carousel')) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    // Keep focus on a stable control while the previously central image moves aside.
    const step = event.key === 'ArrowLeft' ? -1 : 1;
    dialogContent.querySelector(`[data-carousel-step="${step}"]`).focus({ preventScroll: true });
    updateGallery(galleryIndex + step);
  });
  const showImage = (index) => {
    activeImage = (index + activeProject.images.length) % activeProject.images.length;
    const img = activeProject.images[activeImage];
    imageViewer.querySelector('#image-full').src = img.src;
    imageViewer.querySelector('#image-full').alt = img.alt;
    imageViewer.querySelector('#image-caption').textContent = screenName(activeProject, activeImage);
    imageViewer.classList.toggle('image-viewer-wide', img.width > img.height);
    imageViewer.querySelector('#image-position').textContent = `${activeProject.name} · ${activeImage + 1} / ${activeProject.images.length}`;
    imageViewer.scrollTop = 0;
  };
  dialogContent.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-screen]');
    if (!trigger) return;
    imageTrigger = trigger;
    showImage(Number(trigger.dataset.screen));
    imageViewer.showModal();
    document.body.classList.add('dialog-open');
    imageViewer.querySelector('[data-image-close]').focus();
  });
  imageViewer.querySelector('[data-image-close]').addEventListener('click', () => imageViewer.close());
  imageViewer.querySelector('[data-image-prev]').addEventListener('click', () => showImage(activeImage - 1));
  imageViewer.querySelector('[data-image-next]').addEventListener('click', () => showImage(activeImage + 1));
  imageViewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(activeImage + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  imageViewer.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    imageTrigger?.focus({ preventScroll: true });
  });
  const projectButtons = [...projectList.querySelectorAll('[data-project]')];
  const selectProject = (button) => {
      const project = projects.find((item) => item.id === button.dataset.project);
      activeProject = project;
      dialog.classList.toggle('project-story', hasStory(project));
      dialog.classList.toggle('project-story-web', ['fit', 'sqlp', 'galsu'].includes(project.id));
      dialog.classList.toggle('project-story-safy', project.id === 'safy');
      projectButtons.forEach((tab) => {
        const selected = tab === button;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      dialog.setAttribute('aria-labelledby', button.id);
      dialogContent.innerHTML = `<div class="dialog-heading"><p class="eyebrow">${escape(project.category)}</p><div class="project-title-line"><h2 id="dialog-title">${escape(project.name)}</h2>${project.fullName ? `<p class="project-full-name">${escape(project.fullName)}</p>` : ''}</div><p class="dialog-subtitle">${escape(project.title)}</p>${project.award ? `<p class="dialog-award">${awardIcon}<span>${escape(project.award)}</span></p>` : ''}<dl class="project-meta"><div><dt>역할</dt><dd>${highlight(project.role, [project.role])}</dd></div><div><dt>${escape(project.periodLabel || '기간')}</dt><dd>${escape(project.period)}</dd></div><div><dt>팀</dt><dd>${escape(project.team)}</dd></div></dl>${tags(project.tags)}</div>
      <div class="dialog-body">${project.id === 'galsu' ? galsuIntro(project) : project.id === 'sqlp' ? sqlpIntro(project) : project.id === 'safy' ? safyIntro(project) : project.id === 'fit' ? fitIntro(project) : project.id === 'eodilog' ? storyIntro(project) : ''}<section><h3>어떤 서비스인가요?</h3><p>${highlight(project.intro, project.id === 'galsu' ? ['지역 특화 여행 서비스'] : [])}</p></section><section><h3>제가 맡은 일</h3><p>${highlight(project.contribution, contributionHighlights[project.id] || [])}</p></section>
      ${project.competencies ? `<section class="competency-section"><h3>핵심 역량</h3>${tags(project.competencies)}</section>` : ''}
      ${project.metrics.length ? `<div class="metrics">${project.metrics.map((metric) => `<div><strong>${escape(metric.value)}</strong><span>${escape(metric.label)}</span></div>`).join('')}</div>` : ''}
      ${project.sections.map((section, index) => `<section class="case-section ${project.id === 'safy' ? 'safy-case-' + index : ''} ${hasStory(project) ? 'story-case' : ''}"><div class="case-copy"><h3>${escape(section.title)}</h3>${section.skills ? `<p class="case-skills">${escape(section.skills)}</p>` : ''}<p>${escape(section.body)}</p><p class="case-result">${highlightResult(section.result)}</p>${section.details ? `<details class="case-details"><summary><span>구현 과정 보기 · ${escape(section.detailTitle)}</span><span class="expand" aria-hidden="true"></span></summary><ul>${section.details.map((detail) => `<li>${escape(detail)}</li>`).join('')}</ul></details>` : ''}</div>${project.id === 'galsu' ? galsuCaseMedia(project, index) : project.id === 'sqlp' ? sqlpCaseMedia(project, index) : project.id === 'safy' ? safyCaseMedia(project, index) : project.id === 'fit' ? fitCaseMedia(project, index) : project.id === 'eodilog' ? `<div class="story-case-media">${screenFigure(project, [3, 5, 1][index])}</div>` : ''}</section>`).join('')}
      ${project.id === 'fit' ? fitFrontend(project) : project.frontend ? `<section class="frontend-contribution"><p class="eyebrow">FRONTEND CONTRIBUTION</p><h3>${escape(project.frontend.title)}</h3><p>${escape(project.frontend.body)}</p><ul>${project.frontend.items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul></section>` : ''}
      ${hasStory(project) ? storyGallery(project) : `<section><h3>서비스 화면</h3><div class="detail-gallery">${project.images.map((img) => `<figure><img src="${img.src}" alt="${escape(img.alt)}" loading="lazy"><figcaption>${escape(img.caption)}</figcaption></figure>`).join('')}</div></section>`}
      ${project.reflection ? `<section class="reflection"><h3>${escape(project.reflectionTitle || '돌아보며')}</h3><p>${escape(project.reflection)}</p></section>` : ''}</div>`;
      updateGallery(0);
  };
  projectButtons.forEach((button, index) => {
    button.addEventListener('click', () => selectProject(button));
    button.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % projectButtons.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + projectButtons.length) % projectButtons.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = projectButtons.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      selectProject(projectButtons[next]);
      projectButtons[next].focus({ preventScroll: true });
      projectButtons[next].scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    });
  });
  selectProject(projectButtons[0]);
  let toastTimer;
  const toast = document.querySelector('#toast');
  document.querySelectorAll('[data-copy]').forEach((button) => button.addEventListener('click', async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(button.dataset.copy);
        copied = true;
      }
    } catch { /* Fall back to selecting a temporary text field. */ }
    if (!copied) {
      const input = document.createElement('textarea');
      input.value = button.dataset.copy;
      input.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.append(input);
      input.select();
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      input.remove();
      button.focus({ preventScroll: true });
    }
    toast.textContent = copied ? '클립보드에 복사했습니다.' : `자동 복사가 지원되지 않습니다. 직접 선택해 복사해 주세요: ${button.dataset.copy}`;
    toast.classList.add('visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('visible'), copied ? 2800 : 8000);
  }));
})();
