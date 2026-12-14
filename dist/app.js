(() => {
  'use strict';
  const headline = document.getElementById('hero-title');
  if (headline && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const lines = [...headline.querySelectorAll('span')];
    headline.setAttribute('aria-label', lines.map(line => line.textContent).join(' '));
    let delay = 120;
    for (const line of lines) {
      line.setAttribute('aria-hidden', 'true');
      const letters = Array.from(line.textContent, char => {
        const letter = document.createElement('i');
        letter.textContent = char;
        letter.style.animationDelay = delay + 'ms';
        delay += 65;
        return letter;
      });
      line.replaceChildren(...letters);
      line.classList.add('typing');
      delay += 125;
    }
  }
  // Finish the entrance once, even when focus moves from an icon to its dialog.
  const hero = document.querySelector('.hero');
  function finishEntrance() {
    for (const animation of hero.getAnimations({ subtree: true })) {
      if (['hero-arrive', 'hero-type'].includes(animation.animationName)) animation.finish();
    }
    hero.removeEventListener('focusin', finishEntrance);
    hero.removeEventListener('click', finishEntrance, true);
  }
  hero.addEventListener('focusin', finishEntrance);
  hero.addEventListener('click', finishEntrance, true);
  const { experience } = window.PORTFOLIO;
  const projectOrder = ['fit', 'eodilog', 'safy', 'sqlp', 'galsu'];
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
  const highlightWork = text => highlight(text, [
    '사전·사후 응답자를 매칭', 'COUNTIF로 중복 여부', 'SPSS에서 병합',
    '대응표본 t검정', '실제 p값과 다른 해석을 수정', 'Split File을 해제',
    '키워드 빈도·공출현 관계', 'WordCloud', 'NetworkX', '뉴스레터 콘텐츠로 정리'
  ]);
  const overview = window.PORTFOLIO.experienceOverview;
  const disclosure = (title, items) => `<details class="case-details"><summary><span>상세 내용 보기 · ${escape(title)}</span><span class="expand" aria-hidden="true"></span></summary><ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul></details>`;
  document.querySelector('.experience-meta .tags').innerHTML = overview.tools.map((tool) => `<span>${escape(tool)}</span>`).join('');
  document.querySelector('.experience-content .section-lead').textContent = overview.intro;
  document.querySelector('#experience-list').innerHTML = experience.map((item, index) => `<article class="experience-row">
    <div class="experience-row-title"><span class="problem-number">0${index + 1}</span><h3>${escape(item.shortTitle)}</h3></div>
    <div class="experience-row-copy"><p>${escape(item.summary)}</p><p class="experience-outcome">${highlightResult(item.result)}</p></div>
    <button type="button" class="problem-toggle" data-experience="${index}" aria-haspopup="dialog" aria-label="${escape(item.shortTitle)} 업무 자세히 보기">업무 자세히 보기<span class="expand" aria-hidden="true"></span></button>
  </article>`).join('') + `<article class="experience-row">
    <div class="experience-row-title"><span class="problem-number" aria-hidden="true">＋</span><h3>함께 맡은 일</h3></div>
    <div class="experience-row-copy"><p>문항별 통계표를 만들고 자유서술 의견을 분류했습니다.</p><p class="experience-outcome">${highlightResult('보고서 검수 · 통계값과 사례 수, 본문 대조')}</p></div>
    <button type="button" class="problem-toggle" data-experience="extra" aria-haspopup="dialog" aria-label="함께 맡은 일 업무 자세히 보기">업무 자세히 보기<span class="expand" aria-hidden="true"></span></button></article>`;

  const dialog = document.querySelector('#project-panel');
  const dialogContent = document.querySelector('#dialog-content');
  // Screen stories share the image viewer, with layouts suited to mobile and web captures.
  const screenNames = ['지도 홈', '장소 추출', '사진 정리', '공동 경비', '여행 기록', '사진 장소 연결'];
  const hasStory = (project) => ['eodilog', 'fit', 'safy', 'sqlp', 'galsu'].includes(project.id);
  const screenName = (project, index) => project.images[index].title || screenNames[index];
  const phoneClass = (project, img) =>
    ['eodilog', 'safy'].includes(project.id) && img.height > img.width ? ' phone-frame' + (img.cafePreview ? ' cafe-preview' : '') : '';
  const screenFigure = (project, index) => {
    const img = project.images[index];
    return `<figure class="story-screen"><button class="screen-zoom${phoneClass(project, img)}" data-screen="${index}" aria-label="${escape(screenName(project, index))} 화면 크게 보기"><img src="${img.src}" alt="${escape(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy"><span class="zoom-label" aria-hidden="true">크게 보기 ↗</span></button><figcaption><strong>${escape(screenName(project, index))}</strong></figcaption></figure>`;
  };
  const fitPipeline = `<figure class="fit-pipeline fit-flow">
    <figcaption>공시 데이터 파이프라인</figcaption>
    <ol>
      <li><span>01 · 수집</span><strong>DART API·공시 원문</strong></li>
      <li><span>02 · 정제</span><strong>Spark 파싱</strong></li>
      <li><span>03 · 검증 및 적재</span><strong>매출 검산·PostgreSQL 적재</strong></li>
      <li><span>04 · 서비스 연동</span><strong>기업 분석 화면</strong></li>
    </ol>
  </figure>`;
  const fitIntro = project => `
    <section class="fit-results" aria-labelledby="fit-results-title">
      <h3 id="fit-results-title">주요 성과<span lang="en">Highlights</span></h3>
      <dl class="fit-metrics">
        <div><dt>처리 대상 기업</dt><dd><strong>2,516</strong>개사</dd></div>
        <div><dt>처리한 공시 문서</dt><dd><strong>11,580</strong>건</dd></div>
        <div><dt>분당 추출 처리량</dt><dd>약 <strong>2.35</strong>배</dd></div>
      </dl>
      <p class="fit-basis">당시 서버에서 측정한 추출 처리량 <span>분당 8.1건 → 약 19건</span></p>
      ${fitPipeline}
    </section>
    <section class="story-overview fit-overview"><div class="story-overview-heading"><h3>기업을 읽고, 나만의 답변을 준비하세요</h3></div>${screenFigure(project, 0)}</section>`;
  const galsuIntro = (project) => `<section class="story-overview fit-overview"><div class="story-overview-heading"><h3>대전 여행, 휠체어로도 갈 수 있을까?<br>출발 전에 3D로 길을 살펴보세요</h3></div>${screenFigure(project, 0)}</section>`;
  const galsuCaseMedia = (project, index) => `<div class="fit-case-media">${(index === 0 ? [1, 2] : index === 1 ? [3] : [4]).map(i => screenFigure(project, i)).join('')}</div>`;
  const sqlpIntro = (project) => `<section class="story-overview fit-overview"><div class="story-overview-heading"><h3>맞힌 SQL 문제도 설명이 막힌다면?<br>내 풀이에서 복습할 개념을 찾아보세요</h3></div>${screenFigure(project, 0)}</section>`;
  const sqlpCaseMedia = (project, index) => `<div class="fit-case-media">${(index === 0 ? [1] : index === 1 ? [2, 3] : [4]).map(i => screenFigure(project, i)).join('')}</div>`;
  const safyIntro = (project) => `<section class="story-overview"><div class="story-overview-heading"><h3>시민의 제보부터 관리자의 대응까지, 더 신속하게</h3></div><div class="safy-pair">${[0, 1].map(i => screenFigure(project, i)).join('')}</div></section>`;
  const safyCaseMedia = (project, index) => index === 0
    ? `<div class="story-case-media">${screenFigure(project, 2)}</div>`
    : index === 1
      ? `<div class="safy-pair safy-comparison">${[3, 4].map(i => screenFigure(project, i)).join('')}</div>`
      : `<div class="fit-case-media">${screenFigure(project, 5)}</div>`;
  const fitCaseMedia = (project, index) => {
    if (index === 0) return fitPipeline;
    return `<div class="fit-case-media">${screenFigure(project, index === 1 ? 2 : 1)}</div>`;
  };
  const fitFrontend = (project) => `<section class="frontend-contribution fit-frontend"><p class="eyebrow">FRONTEND CONTRIBUTION</p><h3>${escape(project.frontend.title)}</h3><p>${escape(project.frontend.body)}</p><div class="fit-frontend-examples">${project.frontend.items.map((item, i) => `<div class="fit-frontend-example"><p>${escape(item)}</p>${screenFigure(project, [3, 4, 5][i])}</div>`).join('')}</div></section>`;
  const storyIntro = (project) => `<section class="story-overview"><div class="story-overview-heading"><h3>여행 준비부터 사진과 경비 정리까지, 한 번에</h3></div><div class="story-preview">${[0, 2, 4].map((i) => screenFigure(project, i)).join('')}</div></section>`;
  const screenGallery = (project) => `<div class="phone-carousel ${project.images.some(img => img.width > img.height) ? 'has-landscape' : ''} ${project.images.some(img => img.height >= img.width) ? 'has-portrait' : ''}" role="region" aria-roledescription="슬라이드 갤러리" aria-label="${escape(project.name)} 서비스 화면"><div class="phone-carousel-stage">${project.images.map((img, index) => `<div class="carousel-slide ${img.width > img.height ? 'is-landscape' : ''}" style="--image-ratio:${img.width} / ${img.height}" data-slide="${index}" aria-hidden="true"><button type="button" class="carousel-screen${phoneClass(project, img)}" tabindex="-1" aria-label="${escape(screenName(project, index))} 화면 크게 보기"><img src="${img.src}" alt="${escape(img.alt)}" width="${img.width}" height="${img.height}" loading="lazy"><span class="carousel-zoom-hint" aria-hidden="true">크게 보기 ↗</span></button></div>`).join('')}<button type="button" class="carousel-arrow carousel-prev" data-carousel-step="-1" aria-label="이전 서비스 화면">←</button><button type="button" class="carousel-arrow carousel-next" data-carousel-step="1" aria-label="다음 서비스 화면">→</button></div><p class="carousel-caption" aria-live="polite" aria-atomic="true"><strong data-carousel-name></strong><span data-carousel-position></span></p></div>`;
  const storyGallery = (project) => `<section class="story-gallery-section"><div class="story-gallery-heading case-study-heading"><h3>주요 화면<span lang="en">Screens</span></h3><span>총 ${project.images.length}장</span></div>${screenGallery(project)}</section>`;
  const imageViewer = document.createElement('dialog');
  imageViewer.className = 'image-viewer';
  imageViewer.setAttribute('aria-label', '서비스 화면 확대 보기');
  imageViewer.innerHTML = '<div class="image-viewer-toolbar"><span id="image-position" aria-live="polite"></span><button type="button" data-image-close aria-label="확대 화면 닫기">닫기 ×</button></div><figure><div class="viewer-screen"><img id="image-full" alt=""></div><figcaption id="image-caption"></figcaption></figure><div class="image-viewer-nav"><button type="button" data-image-prev aria-label="이전 이미지">← 이전</button><button type="button" data-image-next aria-label="다음 이미지">다음 →</button></div>';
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
    imageViewer.querySelector('.viewer-screen').classList.toggle('cafe-preview', !!img.cafePreview);
    imageViewer.querySelector('#image-full').src = img.src;
    imageViewer.querySelector('#image-full').alt = img.alt;
    imageViewer.querySelector('#image-caption').textContent = screenName(activeProject, activeImage);
    imageViewer.classList.toggle('image-viewer-wide', img.width > img.height);
    imageViewer.querySelector('#image-position').textContent = `${activeProject.name} · ${activeImage + 1} / ${activeProject.images.length}`;
    imageViewer.scrollTop = 0;
  };
  const openScreen = (event) => {
    const trigger = event.target.closest('[data-screen]');
    if (!trigger) return;
    imageTrigger = trigger;
    showImage(Number(trigger.dataset.screen));
    imageViewer.showModal();
    document.body.classList.add('dialog-open');
    imageViewer.querySelector('[data-image-close]').focus();
  };
  dialogContent.addEventListener('click', openScreen);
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
    if (!caseDialog.open) document.body.classList.remove('dialog-open');
    imageTrigger?.focus({ preventScroll: true });
  });
  const caseDialog = document.createElement('dialog');
  caseDialog.className = 'case-dialog';
  caseDialog.setAttribute('aria-labelledby', 'case-dialog-title');
  caseDialog.innerHTML = '<header class="case-dialog-header"><div><p class="eyebrow">어디로그 · 문제 해결</p><h2 id="case-dialog-title"></h2></div><button type="button" data-case-close aria-label="해결 과정 닫기">닫기 ×</button></header><div class="case-dialog-content"></div>';
  document.body.append(caseDialog);
  let caseTrigger;
  const fitCaseDetail = (project, section, index) => `<div class="fit-case-detail">
    <p class="case-skills">${escape(section.skills)}</p><p>${escape(section.body)}</p>
    <p class="case-result">${highlightResult(section.result)}</p>
    ${section.sqlExample ? `<figure class="fit-sql"><figcaption>SQL 예시 · 가상 매출 데이터로 재현</figcaption><pre><code>${escape(section.sqlExample)}</code></pre></figure>` : section.flow ? `<figure class="fit-pipeline"><ol>${section.flow.map(([label, action], i) => `<li><span>0${i + 1} · ${escape(label)}</span><strong>${escape(action)}</strong></li>`).join('')}</ol></figure>`
      : project.id === 'safy' ? safyCaseMedia(project, index) : project.id === 'sqlp' ? sqlpCaseMedia(project, index) : project.id === 'galsu' ? galsuCaseMedia(project, index) : fitCaseMedia(project, index)}
    <h3>${escape(section.detailTitle)}</h3><ul class="eodilog-technical-notes">${section.details.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
  </div>`;
  const caseDetail = (project, section, index) => ['fit', 'safy', 'sqlp', 'galsu'].includes(project.id) ? fitCaseDetail(project, section, index) : `<div class="eodilog-problem-detail"><div class="case-copy"><p class="eyebrow">${escape(section.kind)}</p>
          <dl class="case-narrative"><div><dt>${index === 0 ? '문제와 제약' : '발생한 문제'}</dt><dd>${highlight(section.body, section.highlights?.body || [])}</dd></div><div><dt>내가 한 일</dt><dd>${highlight(section.action, section.highlights?.action || [])}</dd></div><div><dt>${index === 1 ? '확인한 결과' : '구현 결과'}</dt><dd>${highlight(section.result, section.highlights?.result || [])}</dd></div></dl>
          <h3 class="eodilog-detail-label">구현 세부 사항</h3><ul class="eodilog-technical-notes">${section.details.map(item => `<li>${escape(item)}</li>`).join('')}</ul>
        </div><div class="story-case-media">${screenFigure(project, [3, 5, 1][index])}</div></div>`;
  dialogContent.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-case]');
    if (!trigger) return;
    const index = Number(trigger.dataset.case);
    const section = activeProject.sections[index];
    caseTrigger = trigger;
    caseDialog.querySelector('.case-dialog-header .eyebrow').textContent = `${activeProject.name} · 문제 해결`;
    caseDialog.querySelector('[data-case-close]').setAttribute('aria-label', '해결 과정 닫기');
    caseDialog.querySelector('#case-dialog-title').textContent = section.shortTitle;
    caseDialog.querySelector('.case-dialog-content').innerHTML = caseDetail(activeProject, section, index);
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    caseDialog.querySelector('[data-case-close]').focus({ preventScroll: true });
  });
  // Illustrative records only. No employer data is embedded in the examples.
  const exampleTable = (headers, rows) => `<table><thead><tr>${headers.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label,...values]) => `<tr><th scope="row">${label}</th>${values.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  const samplePairs = [[3,4],[3,3],[4,3],[2,3],[3,4],[4,4],[3,2],[2,3],[4,3],[3,4],[2,2],[4,4]];
  const sampleId = i => 'P' + String(i + 1).padStart(2,'0');
  const sampleBars = (items, max) => `<div class="sample-bars">${items.map(([label,value,unit]) =>
    `<div><span>${label}</span><i aria-hidden="true"><b style="width:${100*value/max}%"></b></i><strong>${value}${unit}</strong></div>`).join('')}</div>`;
  function analysisExample(key) {
    let title, visual, insight, more, moreLabel;
    if (key === '0') {
      title = '사전·사후 설문에서 같은 응답자 찾기';
      visual = `<div class="sample-counts"><span>사전 <b>14건</b></span><span>사후 <b>13건</b></span><span>최종 매칭 <b>12명</b></span></div>` +
        exampleTable(['식별키','사전','사후','처리 기준'],[
          ['P01','1건','1건','분석 포함'],['P02','2건','1건','중복 1건 제외'],
          ['P13','1건','없음','사후 누락'],['P14','없음','1건','사전 누락']
        ]);
      insight = '사전 설문에서 중복 1건을 제거한 뒤, 두 시점에 모두 응답한 12명만 비교했습니다.';
      moreLabel = '전체 매칭표 보기 · 가상 식별키 14개';
      more = exampleTable(['식별키','사전','사후','분석'],Array.from({length:14},(_,i)=>[sampleId(i),i===13?'없음':i===1?'2건':'1건',i===12?'없음':'1건',i<12?'포함':'제외']));
    } else if (key === '1') {
      title = '교육 후 협업 점수는 얼마나 달라졌을까?';
      // Two-sided paired t-test on post minus pre. n=12, df=11.
      const means = [0,1].map(k=>(samplePairs.reduce((s,p)=>s+p[k],0)/samplePairs.length).toFixed(2));
      visual = `<p>동일 응답자 12명 · 5점 척도 평균</p>${sampleBars([['교육 전',means[0],'점'],['교육 후',means[1],'점']],5)}
        <div class="sample-test">대응표본 t검정 · 양측 <strong>t(11) = 0.69　p = 0.504</strong></div>`;
      insight = '평균은 0.17점 올랐지만, 유의수준 5%에서 통계적으로 유의한 차이는 확인되지 않았습니다.';
      moreLabel = '응답자별 점수와 변화량 보기';
      more = exampleTable(['식별키','교육 전','교육 후','변화'],samplePairs.map(([a,b],i)=>[sampleId(i),a,b,(b>a?'+':'')+(b-a)]));
    } else if (key === '2') {
      title = '경력개발과 함께 등장한 키워드';
      const words = ['경력개발','직무만족','조직몰입','이직의도'];
      const titles = [[0,1,2],[0,1],[0,2],[0,1,3],[0,1],[0,2],[1,2],[0,3],[2,3],[0,1]];
      const counts = words.map((_,i)=>titles.filter(row=>row.includes(i)).length);
      const coords = [[82,62],[215,62],[82,157],[215,157]];
      const links = [];
      words.forEach((word,i)=>words.slice(i+1).forEach((other,j)=>{
        const end=i+j+1;
        const count=titles.filter(row=>row.includes(i)&&row.includes(end)).length;
        if(count>=2) links.push([i,end,count]);
      }));
      visual = `<p>가상 논문 제목 10개 · 한 제목에서 함께 나온 횟수가 2회 이상인 단어만 연결</p>
        <div class="sample-network"><svg viewBox="0 0 296 216" role="img" aria-label="${links.map(([i,j,n])=>words[i]+'과 '+words[j]+' '+n+'회').join(', ')}">
        ${links.map(([i,j,n])=>`<line x1="${coords[i][0]}" y1="${coords[i][1]}" x2="${coords[j][0]}" y2="${coords[j][1]}" stroke="#bbb18a" stroke-width="${n*1.7}"/>`).join('')}
        ${coords.map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${25+counts[i]*1.8}" fill="${i===0?'#f3e58d':'#fffef8'}" stroke="#d8cc91"/><text x="${x}" y="${y+4}" text-anchor="middle" fill="#292a24" font-size="12" font-weight="650">${words[i]}</text>`).join('')}
        </svg>${sampleBars(words.map((w,i)=>[w,counts[i],'회']),10)}</div><p>원 크기는 등장 빈도, 선 굵기는 함께 등장한 횟수를 나타냅니다.</p>`;
      insight = '경력개발이 등장한 8개 제목 중 5개에 직무만족이 함께 나왔습니다. 두 단어가 가장 자주 등장한 조합입니다.';
      moreLabel = '제목별 키워드와 공출현 횟수 보기';
      more = exampleTable(['제목 번호','추출 키워드'],titles.map((row,i)=>[i+1,row.map(k=>words[k]).join(' · ')])) + exampleTable(['키워드 조합','공출현'],links.map(([i,j,n])=>[words[i]+' · '+words[j],n+'회']));
    } else {
      title = '웹사이트 개선 요청을 복수응답으로 집계하기';
      const responses = [[0,1],[0,2],[0],[1],[0,1],[0,2],[1],[2],[0],[0,1]];
      const groups = ['검색','메뉴 구조','모바일 UX'];
      const selections = responses.flat().length;
      const pct = (n,total) => (100*n/total).toFixed(1)+'%';
      visual = `<p>응답자 10명 · 복수응답 15건</p>` + exampleTable(['분류','선택 수','응답자 기준','선택 수 기준'],groups.map((g,i)=>{
        const count = responses.filter(row=>row.includes(i)).length;
        return [g,count+'건',pct(count,responses.length),pct(count,selections)];
      }).concat([['합계','15건','150.0%','100.0%']]));
      insight = '검색 개선을 요청한 사람은 10명 중 7명(70%)입니다. 전체 선택 15건 중 검색의 비중은 46.7%로, 집계 기준에 따라 값이 달라집니다.';
      moreLabel = '자유서술 의견 분류 예시 보기';
      more = exampleTable(['가상 의견','분류'],[['검색 결과와 메뉴 위치를 찾기 어려워요.','검색 · 메뉴 구조'],['휴대폰에서 검색창이 너무 작아요.','검색 · 모바일 UX'],['휴대폰에서 버튼을 누르기 어려워요.','모바일 UX']]);
    }
    return `<figure class="analysis-sample">
      <figcaption><span>가상 데이터로 재현</span><strong>${title}</strong></figcaption>
      ${visual}
      <p class="sample-insight">${insight}</p>
      <details><summary>${moreLabel}</summary>${more}</details>
      <p class="sample-disclaimer">분석 과정을 설명하기 위해 만든 예시이며 실제 회사 자료와 결과는 포함하지 않았습니다.</p>
    </figure>`;
  }
  document.querySelector('#experience-list').addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-experience]');
    if (!trigger) return;
    const extra = trigger.dataset.experience === 'extra';
    const item = extra ? null : experience[Number(trigger.dataset.experience)];
    caseTrigger = trigger;
    caseDialog.querySelector('.case-dialog-header .eyebrow').textContent = '와이즈인컴퍼니 · EXPERIENCE';
    caseDialog.querySelector('#case-dialog-title').textContent = extra ? '함께 맡은 일' : item.shortTitle;
    caseDialog.querySelector('[data-case-close]').setAttribute('aria-label', '업무 상세 닫기');
    caseDialog.querySelector('.case-dialog-content').innerHTML = extra
      ? `<div class="experience-modal-copy"><p>${escape(overview.extraTitle)}</p>${analysisExample(trigger.dataset.experience)}<h3>집계와 검수 과정</h3><ul class="eodilog-technical-notes">${overview.extraDetails.map(detail => `<li>${escape(detail)}</li>`).join('')}</ul></div>`
      : `<div class="experience-modal-copy"><p class="case-skills">${escape(item.skills)}</p><p>${highlightWork(item.body)}</p><p class="experience-modal-result">${highlightResult(item.result)}</p>${analysisExample(trigger.dataset.experience)}<h3>${escape(item.detailTitle)}</h3><ul class="eodilog-technical-notes">${item.details.map(detail => `<li>${highlightWork(detail)}</li>`).join('')}</ul></div>`;
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    caseDialog.querySelector('[data-case-close]').focus({ preventScroll: true });
  });
  dialogContent.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-frontend]');
    if (!trigger) return;
    const project = activeProject;
    caseTrigger = trigger;
    caseDialog.querySelector('.case-dialog-header .eyebrow').textContent = 'FIT · FRONTEND';
    caseDialog.querySelector('#case-dialog-title').textContent = project.frontend.title;
    caseDialog.querySelector('[data-case-close]').setAttribute('aria-label', '화면 구현 상세 닫기');
    caseDialog.querySelector('.case-dialog-content').innerHTML = `<div class="fit-case-detail"><p>${escape(project.frontend.body)}</p><div class="fit-frontend-examples">${project.frontend.items.map((item, i) => `<section class="fit-frontend-example"><p>${escape(item)}</p>${screenFigure(project, [3, 4, 5][i])}</section>`).join('')}</div></div>`;
    caseDialog.showModal();
    caseDialog.scrollTop = 0;
    document.body.classList.add('dialog-open');
    caseDialog.querySelector('[data-case-close]').focus({ preventScroll: true });
  });
  caseDialog.querySelector('[data-case-close]').addEventListener('click', () => caseDialog.close());
  caseDialog.addEventListener('click', (event) => {
    if (event.target === caseDialog) caseDialog.close();
  });
  caseDialog.addEventListener('close', () => {
    if (!imageViewer.open) document.body.classList.remove('dialog-open');
    caseTrigger?.focus({ preventScroll: true });
  });
  caseDialog.addEventListener('click', openScreen);
  const workMedia = project => {
    if (project.id === 'safy') return `<div class="fit-work-media safy-work-screens">
      ${screenFigure(project, 2)}
      ${screenFigure(project, 4)}
    </div>`;
    if (project.id === 'eodilog') return `<figure class="eodilog-work-media">
      <div class="eodilog-screen-pair">${[2, 4].map(index => screenFigure(project, index)).join('')}</div>
      <figcaption>여행 사진 정리부터 경비·기록까지</figcaption>
    </figure>`;
    return `<div class="fit-work-media">${screenFigure(project, project.workImage ?? 1)}</div>`;
  };
  const projectCaseStudy = (project) => `
    ${project.id === 'fit' ? fitIntro(project) : project.id === 'safy' ? safyIntro(project) : project.id === 'sqlp' ? sqlpIntro(project) : project.id === 'galsu' ? galsuIntro(project) : storyIntro(project)}
    <section class="eodilog-work" aria-labelledby="${project.id}-work-title">
      <header class="case-study-heading"><h3 id="${project.id}-work-title">담당 업무<span lang="en">What I did</span></h3></header>
      <div class="eodilog-work-layout${project.id === 'safy' ? ' safy-work' : ''}">
        ${workMedia(project)}
        <div class="eodilog-work-copy">
          <dl class="work-roles">
            ${project.workGroups.map(group => `<div><dt>${escape(group.title)}</dt><dd>${escape(group.body)}</dd></div>`).join('')}
          </dl>
          ${project.scopeNote ? `<p class="project-scope-note">${escape(project.scopeNote)}</p>` : ''}${project.id === 'fit' ? '<button type="button" class="problem-toggle" data-frontend aria-haspopup="dialog">화면 구현 자세히 보기<span class="expand" aria-hidden="true"></span></button>' : ''}
        </div>
      </div>
    </section>
    <section class="eodilog-problems" aria-labelledby="${project.id}-problems-title">
      <header class="case-study-heading"><h3 id="${project.id}-problems-title">문제 해결<span lang="en">Problem solving</span></h3></header>
      <div class="eodilog-problem-grid">${project.sections.map((section, index) => `<article class="eodilog-problem">
        <span class="problem-number">0${index + 1}</span><h4>${escape(section.shortTitle)}</h4><p class="problem-summary">${escape(section.summary)}</p>
        <button type="button" class="problem-toggle" data-case="${index}" aria-haspopup="dialog" aria-label="${escape(section.shortTitle)} 해결 과정 보기">해결 과정 보기<span class="expand" aria-hidden="true"></span></button>
      </article>`).join('')}</div>
    </section>`;
  const projectButtons = [...projectList.querySelectorAll('[data-project]')];
  const selectProject = (button) => {
      const project = projects.find((item) => item.id === button.dataset.project);
      activeProject = project;
      dialog.classList.toggle('project-story', hasStory(project));
      dialog.classList.toggle('project-story-web', ['fit', 'sqlp', 'galsu'].includes(project.id));
      dialog.classList.toggle('project-story-safy', project.id === 'safy');
      dialog.classList.toggle('project-story-eodilog', project.id === 'eodilog');
      dialog.classList.toggle('project-story-fit', project.id === 'fit');
      dialog.classList.toggle('project-story-sqlp', project.id === 'sqlp');
      dialog.classList.toggle('project-story-galsu', project.id === 'galsu');
      projectButtons.forEach((tab) => {
        const selected = tab === button;
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      dialog.setAttribute('aria-labelledby', button.id);
      dialogContent.innerHTML = `<div class="dialog-heading"><div class="project-summary"><p class="eyebrow">${escape(project.category)}</p><div class="project-title-line"><h2 id="dialog-title">${escape(project.name)}</h2>${project.fullName ? `<p class="project-full-name">${escape(project.fullName).replace(/\b[A-Z]/g, '<strong>$&</strong>')}</p>` : ''}</div><p class="dialog-subtitle">${escape(project.title)}</p></div>
        <dl class="project-facts">
          <div><dt>기간</dt><dd>${escape(project.period)}</dd></div>
          ${project.division ? `<div><dt>부문</dt><dd>${escape(project.division)}</dd></div>` : ''}
          <div><dt>팀</dt><dd>${escape(project.team)}</dd></div>
          <div><dt>역할</dt><dd>${highlight(project.role, [project.role])}</dd></div>
          ${project.award ? `<div><dt>수상</dt><dd class="${['eodilog', 'safy'].includes(project.id) ? 'project-award-inline' : 'dialog-award'}">${awardIcon}<span>${['eodilog', 'safy'].includes(project.id) ? highlight(project.award, [project.award]) : escape(project.award)}</span></dd></div>` : ''}
          <div><dt>기술</dt><dd>${tags(project.primaryTags || project.tags)}</dd></div>
        </dl></div>
      <div class="dialog-body">${['eodilog', 'fit', 'safy', 'sqlp', 'galsu'].includes(project.id) ? projectCaseStudy(project) : `<section><h3>제가 맡은 일</h3><p>${highlight(project.contribution, contributionHighlights[project.id] || [])}</p></section>${project.id === 'galsu' ? galsuIntro(project) : project.id === 'sqlp' ? sqlpIntro(project) : project.id === 'safy' ? safyIntro(project) : project.id === 'fit' ? fitIntro(project) : project.id === 'eodilog' ? storyIntro(project) : ''}<section><h3>어떤 서비스인가요?</h3><p>${highlight(project.intro, project.id === 'galsu' ? ['지역 특화 여행 서비스'] : [])}</p></section>
      ${project.competencies ? `<section class="competency-section"><h3>핵심 역량</h3>${tags(project.competencies)}</section>` : ''}
      ${project.metrics.length ? `<div class="metrics">${project.metrics.map((metric) => `<div><strong>${escape(metric.value)}</strong><span>${escape(metric.label)}</span></div>`).join('')}</div>` : ''}
      ${project.sections.map((section, index) => `<section class="case-section ${project.id === 'safy' ? 'safy-case-' + index : ''} ${hasStory(project) ? 'story-case' : ''}"><div class="case-copy"><h3>${escape(section.title)}</h3>${section.skills ? `<p class="case-skills">${escape(section.skills)}</p>` : ''}<p>${escape(section.body)}</p><p class="case-result">${highlightResult(section.result)}</p>${section.details ? `<details class="case-details"><summary><span>구현 과정 보기 · ${escape(section.detailTitle)}</span><span class="expand" aria-hidden="true"></span></summary><ul>${section.details.map((detail) => `<li>${escape(detail)}</li>`).join('')}</ul></details>` : ''}</div>${project.id === 'galsu' ? galsuCaseMedia(project, index) : project.id === 'sqlp' ? sqlpCaseMedia(project, index) : project.id === 'safy' ? safyCaseMedia(project, index) : project.id === 'fit' ? fitCaseMedia(project, index) : project.id === 'eodilog' ? `<div class="story-case-media">${screenFigure(project, [3, 5, 1][index])}</div>` : ''}</section>`).join('')}
`}
      ${project.id === 'fit' ? '' : project.frontend ? `<section class="frontend-contribution"><p class="eyebrow">FRONTEND CONTRIBUTION</p><h3>${escape(project.frontend.title)}</h3><p>${escape(project.frontend.body)}</p><ul>${project.frontend.items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul></section>` : ''}
      ${hasStory(project) ? storyGallery(project) : `<section><h3>서비스 화면</h3><div class="detail-gallery">${project.images.map((img) => `<figure><img src="${img.src}" alt="${escape(img.alt)}" loading="lazy"><figcaption>${escape(img.caption)}</figcaption></figure>`).join('')}</div></section>`}
      ${project.reflection ? `<section class="reflection"><header class="case-study-heading"><h3>회고<span lang="en">Reflection</span></h3></header><h4>${escape(project.reflectionTitle || '돌아보며')}</h4><p>${escape(project.reflection).replace(/\n/g, '<br>')}</p></section>` : ''}</div>`;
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
  // Advance only at a section boundary so the body of each project stays scrollable.
  const entrances = [...document.querySelectorAll('#projects > .section-heading, #contact')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const nextEntrance = (delta = 0) => {
    if (motion.matches || document.querySelector('dialog[open]')) return null;
    if (window.scrollY < 80) return entrances[0];
    return entrances.slice(1).find(heading => {
      const top = heading.getBoundingClientRect().top;
      return top > innerHeight * .55 && top <= Math.max(innerHeight, delta + 105);
    });
  };
  let settleUntil = 0;
  function enterSection(heading) {
    const offset = document.querySelector('.site-header').offsetHeight + (heading.id === 'contact' ? 0 : 24);
    const distance = heading.getBoundingClientRect().top - offset;
    if (distance <= 0) return;
    settleUntil = performance.now() + 650;
    window.scrollBy({ top: distance, behavior: 'smooth' });
  }
  window.addEventListener('wheel', event => {
    if (event.ctrlKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || document.querySelector('dialog[open]')) return;
    if (event.deltaY <= 0) { settleUntil = 0; return; }
    if (performance.now() < settleUntil) { event.preventDefault(); return; }
    const pixels = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    const target = nextEntrance(pixels);
    if (target && pixels >= 3) {
      event.preventDefault();
      enterSection(target);
    }
  }, { passive: false });
  let swipe;
  window.addEventListener('touchstart', event => {
    swipe = event.touches.length === 1 ? { start: event.touches[0], target: nextEntrance() } : null;
  }, { passive: true });
  window.addEventListener('touchend', event => {
    if (!swipe || event.touches.length) return;
    const end = event.changedTouches[0];
    const dy = swipe.start.clientY - end.clientY;
    const target = swipe.target || nextEntrance();
    if (target && dy > 50 && dy > Math.abs(swipe.start.clientX - end.clientX)) enterSection(target);
    swipe = null;
  }, { passive: true });
  document.querySelectorAll('.interest-baseball').forEach((trigger) => {
    const interestDialog = document.getElementById(trigger.getAttribute('aria-controls'));
    trigger.addEventListener('click', () => {
      interestDialog.showModal();
      document.body.classList.add('dialog-open');
      interestDialog.querySelector('.interest-close').focus({ preventScroll: true });
    });
    interestDialog.querySelector('.interest-close').addEventListener('click', () => interestDialog.close());
    interestDialog.addEventListener('click', (event) => {
      if (event.target !== interestDialog) return;
      const bounds = interestDialog.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) interestDialog.close();
    });
    interestDialog.addEventListener('close', () => {
      if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
      trigger.focus({ preventScroll: true });
    });
  });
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
