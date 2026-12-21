import { render } from 'solid-js/web';
import Labs from './Labs';
import './style.css';

function App() {
  return (<>
    <a class="skip" href="#main">본문 바로가기</a>
    <header>
      <div class="wrap">
        <a class="brand" href="#top">
          <svg aria-hidden="true" width="34" height="34" viewBox="0 0 34 34">
            <rect width="34" height="34" rx="9" fill="#006d63"/>
            <path d="m8 10 7 7-7 7" stroke="white" stroke-width="3" fill="none"/>
            <path d="M17 24h10" stroke="#ff853f" stroke-width="3"/>
          </svg>hyeon582
        </a>
        <nav aria-label="주요 메뉴">
          <a href="#main">소개</a><a href="#field">현장 경험</a><a href="#work">실습 기록</a><a href="#next">다음 목표</a>
        </nav>
      </div>
    </header>
    <main id="main">
      <section class="wrap hero" aria-labelledby="title">
        <div>
          <div class="label" lang="en">CLOUD &amp; DEVOPS</div>
          <h1 id="title">서버를 만들고,<br /><span>안정적인 운영</span>을<br />배우고 있습니다.</h1>
          <p class="intro">안녕하세요, 주니어 개발자 hyeon582입니다. AWS 클라우드와 DevOps·인프라 엔지니어를 목표로 서버 개발부터 배포, 장애 대응까지 공부하고 있습니다.</p>
          <div class="actions">
            <a class="primary" href="#work">실습 기록 보기 <span aria-hidden="true">↓</span></a>
            <a href="https://github.com/hyeon582">GitHub <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <svg class="diagram" viewBox="0 0 500 440" aria-hidden="true" fill="none" stroke="#153c38" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
          <defs>
            <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse">
              <circle cx="9" cy="9" r="1.3" fill="#bddbd6" stroke="none"/>
            </pattern>
            <g id="rack">
              <path fill="#fff" d="M135 232 254 172 378 232V270L258 332 135 270Z"/>
              <path fill="#a0e4da" d="M135 232 258 293 378 232 254 172Z"/>
              <path fill="#008477" d="M258 293 378 232V270L258 332Z"/>
              <path d="m151 259 58 29" stroke-width="6"/>
              <circle cx="236" cy="301" r="5" fill="#ff853f" stroke-width="2"/>
              <path d="M318 277v12m10-17v12m10-17v12m10-17v12m10-17v12"/>
            </g>
          </defs>
          <rect width="500" height="440" fill="url(#dots)" stroke="none"/>
          <path d="M58 314 252 219 456 319 261 421Z" fill="#e0f7f3" stroke="none"/>
          <path d="m164 309-70 35v37m266-80 60 30v42M135 250l-65-32v-56m305 81 63-31v-64" stroke="#008477" stroke-dasharray="6 7"/>
          <g fill="#ff853f">
            <circle cx="94" cy="381" r="7"/><circle cx="420" cy="373" r="7"/>
            <circle cx="70" cy="162" r="7"/><circle cx="438" cy="148" r="7"/>
          </g>
          <use href="#rack" y="60"/><use href="#rack" y="10"/><use href="#rack" y="-40"/>
          <path fill="#5dcebe" d="M182 192C110 192 115 101 175 99 190 6 320 4 334 97 403 98 401 192 342 192Z"/>
          <path fill="white" d="M169 180C97 180 102 89 162 87 177-6 307-8 321 85 390 86 388 180 329 180Z"/>
          <path fill="#ff853f" d="M229 153v-42h-24l37-39 37 39h-24v42Z"/>
          <path d="M100 62v24M88 74h24m278-34v24m-12-12h24" stroke="#008477" stroke-width="5"/>
        </svg>
      </section>
      <section id="field" class="wrap experience" aria-labelledby="field-title">
        <div>
          <div class="label" lang="en">FIELD EXPERIENCE</div>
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
          <div class="label" lang="en">HANDS-ON LABS</div>
          <h2 id="work-title">직접 해본 실습</h2>
          <Labs />
        </div>
      </section>
      <section id="next" class="wrap" aria-labelledby="goal">
        <div class="label" lang="en">NEXT STEP</div>
        <h2 id="goal">내가 만든 서버를 직접 운영하기</h2>
        <p>먼저 Spring Boot 게시판에 MySQL을 연결하고 Docker로 패키징해 가상 머신에 배포할 계획입니다. 이후 AWS로 옮겨 요청이 어디에서 지연되는지 로그와 지표로 찾아보고 싶습니다.</p>
      </section>
    </main>
    <footer><div class="wrap"><a href="https://github.com/hyeon582">GitHub @hyeon582 ↗</a><a href="#top">맨 위로 ↑</a></div></footer>
  </>);
}

render(() => <App />, document.getElementById('app'));
