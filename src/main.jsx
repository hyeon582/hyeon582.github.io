import {createSignal, onMount, onCleanup} from 'solid-js';
import Orbit from './Orbit';
import { render } from 'solid-js/web';
import Labs from './Labs';
import './style.css';

function App() {
  const [paused, pause] = createSignal(matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [active, select] = createSignal('main');
  onMount(() => {
    const sections = [...document.querySelectorAll('main section')];
    const update = () => {
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
      select(bottom ? 'next' : sections.filter(s => s.getBoundingClientRect().top < innerHeight * .42).pop()?.id || 'main');
    };
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('entered');
    }));
    sections.forEach(s => observer.observe(s));
    update();
    addEventListener('scroll', update);
    onCleanup(() => { observer.disconnect(); removeEventListener('scroll', update); });
  });
  return (<div classList={{paused:paused()}}>
    <a class="skip" href="#main">본문 바로가기</a>
    <header>
      <div class="wrap">
        <a class="brand" href="#top">
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><path fill="currentColor" d="M0 29 10 5h6L6 29Zm10 0 6-14h6l-6 14ZM20 29 30 5h4L25 29Z"/></svg>hyeon582
        </a>
        <nav aria-label="주요 메뉴">
          <a aria-current={active()==='main'?'location':undefined} href="#main">소개</a><a aria-current={active()==='field'?'location':undefined} href="#field">현장 경험</a><a aria-current={active()==='work'?'location':undefined} href="#work">실습 기록</a><a aria-current={active()==='next'?'location':undefined} href="#next">다음 목표</a>
        </nav>
        <button class="motion" onClick={()=>pause(!paused())} aria-label={paused()?'애니메이션 재생':'애니메이션 일시 정지'}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused()?'M3 1L15 8 3 15Z':'M3 2H6V14H3ZM10 2H13V14H10Z'}/></svg>
          {paused()?'Play':'Pause'}
        </button>
      </div>
    </header>
    <main id="main">
      <section class="wrap hero" aria-labelledby="title">
        <div>
          <div class="label">CLOUD &amp; DEVOPS PORTFOLIO</div>
          <h1 id="title">현장에서<br/><span>클라우드로.</span></h1>
          <p class="intro">안녕하세요, hyeon582입니다. 제주 526개소의 무인단속 장비를 운영한 경험을 바탕으로 AWS 클라우드와 DevOps 엔지니어를 준비하고 있습니다.</p>
          <div class="actions">
            <a class="primary" href="#work">실습 기록 보기 <span aria-hidden="true">↘</span></a>
            <a href="https://github.com/hyeon582">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <Orbit paused={paused()}/>
      </section>
      <section id="field" class="wrap experience" aria-labelledby="field-title">
        <div>
          <div class="label" lang="en">01  /  FIELD EXPERIENCE</div>
          <h2 id="field-title">제주 ITS 무인단속 장비 운영</h2>
          <p>2024.09 – 2026.08 · 상주 운영</p>
        </div>
        <dl>
          <dt>장비 운영과 유지보수</dt>
          <dd>제주 지역 526개소의 무인단속 장비를 관리하는 운영팀에서 근무했습니다. 산업용 PC 기반 제어기와 IP 카메라, 레이더, LTE 모뎀, 전원 공급 장치를 점검했습니다.</dd>
          <dt>통신 장애 원인 추적</dt>
          <dd>카메라 영상은 RTSP로, 레이더 데이터는 RS-485 통신으로 수신 상태를 확인했습니다. 제어기에 원격으로 접속할 수 없을 때는 원격 데스크톱(RDP) 포트가 연결을 받을 수 있는 상태인지 확인하고, 패킷 크기를 바꿔 가며 네트워크 응답을 비교했습니다.</dd>
        </dl>
      </section>
      <section id="work" aria-labelledby="work-title">
        <div class="wrap">
          <div class="label" lang="en">02  /  HANDS-ON LABS</div>
          <h2 id="work-title">직접 해본 실습</h2>
          <Labs />
        </div>
      </section>
      <section id="next" class="wrap" aria-labelledby="goal">
        <div class="label" lang="en">03  /  NEXT STEP</div>
        <h2 id="goal">내가 만든 서버를 직접 운영하기</h2>
        <p>먼저 Spring Boot 게시판에 MySQL을 연결하고 Docker로 패키징해 가상 머신에 배포할 계획입니다. 이후 AWS로 옮겨 요청이 어디에서 지연되는지 로그와 지표로 찾아보고 싶습니다.</p>
      </section>
    </main>
    <footer><div class="wrap"><a href="https://github.com/hyeon582">GitHub @hyeon582 ↗</a><a href="#top">맨 위로 ↑</a></div></footer>
  </div>);
}

render(() => <App />, document.getElementById('app'));

