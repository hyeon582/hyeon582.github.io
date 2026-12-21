import { createSignal, For } from 'solid-js';

const labs = [
  {
    "title": "서버 개발",
    "description": "학생 정보를 조회하는 API를 만들었습니다. URL로 받은 값이 컨트롤러와 서비스를 거쳐 응답으로 돌아오는 과정을 확인했습니다.",
    "stack": "Java · Spring Boot",
    "icon": "M3 4h18v16H3zM3 9h18M7 12l3 3-3 2m6 0h4"
  },
  {
    "title": "컨테이너 배포",
    "description": "Nginx를 컨테이너로 실행하고 호스트의 8080번 포트를 컨테이너의 80번 포트에 연결해 브라우저에서 접속했습니다.",
    "stack": "Docker · Nginx",
    "icon": "M12 2 2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10M7 4.5l10 5"
  },
  {
    "title": "장애 알림",
    "description": "Lambda 오류 지표에 CloudWatch 경보를 설정했습니다. 경보가 울리면 SNS를 통해 이메일을 받도록 연결했습니다.",
    "stack": "AWS · CloudWatch · SNS",
    "icon": "M2 12h5l3-9 4 18 3-9h5"
  }
];

export default function Labs() {
  const [filter, setFilter] = createSignal('전체');
  const categories = ['전체', ...labs.map(lab => lab.title)];
  const visible = () => labs.filter(lab => filter() === '전체' || lab.title === filter());

  return (
    <>
      <div class="filters" role="group" aria-label="실습 분야">
        <For each={categories}>{category =>
          <button type="button" aria-pressed={filter() === category}
            onClick={() => setFilter(category)}>{category}</button>
        }</For>
      </div>
      <div class="cards" aria-live="polite">
        <For each={visible()}>{lab =>
          <article class="z-card z-card-body">
            <img src={`/lab-${labs.indexOf(lab)}.svg`} alt="" />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">
              <path d={lab.icon} />
            </svg>
            <h3 class="z-card-title">{lab.title}</h3>
            <p>{lab.description}</p>
            <p class="stack">{lab.stack}</p>
          </article>
        }</For>
      </div>
    </>
  );
}

