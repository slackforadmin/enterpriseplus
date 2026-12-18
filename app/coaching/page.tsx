import Link from 'next/link';
import HeroBadge from '@/components/HeroBadge';

const TRAILHEAD_URL =
  'https://trailheadacademy.salesforce.com/all-offerings#f-products=Slack&f-deliveryLang=ko';
const EXPERT_COACHING_URL =
  'https://help.salesforce.com/s/accelerators?product=Slack&pageNumber=1&stage=All_Stages&catalog=All_Catalogs&cardLanguage=Korean';

type ScheduleRow = {
  week: string;
  day: string;
  session: string;
  plan: 'ent' | 'biz';
};

const schedule: ScheduleRow[] = [
  { week: '1주차', day: '수', session: 'Ent+ 마이그레이션 사전작업 가이드', plan: 'ent' },
  { week: '2주차', day: '화', session: 'Ent+ 관리자 세션', plan: 'ent' },
  { week: '2주차', day: '목', session: 'Biz+ 관리자 세션', plan: 'biz' },
  { week: '3주차', day: '수', session: 'Ent+ 마이그레이션 사전작업 가이드', plan: 'ent' },
  { week: '4주차', day: '화', session: 'Ent+ 관리자 세션', plan: 'ent' },
  { week: '4주차', day: '목', session: 'Biz+ 관리자 세션', plan: 'biz' },
];

const prepMail = [
  {
    n: 1,
    title: '조직 초기 설정 방법',
    desc: '세션 전 조직의 기본 환경을 준비합니다.',
    href: '/day1-setup',
    cta: '조직 초기 설정 보기',
  },
  {
    n: 2,
    title: 'SSO 설정 방법',
    desc: '로그인 방식(SSO)을 사전에 구성합니다.',
    href: '/sso',
    cta: 'SSO 설정 보기',
  },
  {
    n: 3,
    title: '이전 워크스페이스 PO에게 이전 승인 요청',
    desc: '기존 워크스페이스의 Primary Owner에게 이전 승인을 미리 요청합니다. (이전 요청 및 동의)',
    href: '/migration/prep',
    cta: '마이그레이션 보기',
  },
];

const coachingSessions: { title: string; desc: string; href?: string }[] = [
  {
    title: 'Slack: 관리자 기본 사항',
    desc: '관리자 대시보드, 보안 제어, 채널 및 앱 관리, 분석, 데이터 보존 기능을 통해 Slack 워크스페이스를 자신 있게 관리하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009daDCAQ&language=en_US',
  },
  {
    title: 'Slack: Slack의 고급 AI 기능',
    desc: 'Slack AI, Slackbot 및 엔터프라이즈 검색을 활용하여 업무 속도를 높이고 자동화하는 방법을 배우고, 관리자 안전장치를 통해 데이터를 안전하게 보호하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da1CAA&language=en_US',
  },
  {
    title: '슬랙: 채널 관리',
    desc: '명확한 명명 규칙, 소유권, 그리고 불필요한 정보를 제거하고 필요한 자료를 쉽게 찾을 수 있도록 정리하는 관행을 통해 확장 가능한 채널 전략을 구축하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da2CAA&language=en_US',
  },
  {
    title: 'Slack: Enterprise+ 기능 개요',
    desc: 'Slack AI 및 Slackbot부터 엔터프라이즈 검색 및 보안에 이르기까지 Enterprise+에 포함된 기능을 확인하고, 어떤 기능을 먼저 활성화하고 도입할지 선택하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da3CAA&language=en_US',
  },
  {
    title: 'Slack: 생산성 향상을 위한 기능',
    desc: '캔버스 및 목록과 같은 주요 생산성 기능을 활용하여 팀 협업을 강화하고 일상적인 업무 흐름을 간소화하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da5CAA&language=en_US',
  },
  {
    title: 'Slack: 워크플로 및 자동화 설정하기',
    desc: '워크플로 빌더의 노코드 및 AI 기능을 활용하여 반복적인 작업을 자동화하고, 거버넌스에 대한 지침을 받으면서 Slack을 도구와 연결하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009daCCAQ&language=en_US',
  },
  {
    title: '슬랙: 슬랙봇',
    desc: 'Slackbot을 스킬, 예약된 작업, Salesforce 및 캘린더와 같은 연결된 도구와 함께 활용하여 Slack을 벗어나지 않고 업무를 완료하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da9CAA&language=en_US',
  },
  {
    title: 'Slack: Slackforce 활용 사례',
    desc: 'Salesforce 레코드의 채널부터 Agentforce 인사이트에 이르기까지 Slack과 Salesforce가 어떻게 더 효과적으로 연동되는지 살펴보고, 시범 운영할 사용 사례를 선택하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009daACAQ&language=en_US',
  },
  {
    title: 'Slack: 외부 협업을 위한 Slack',
    desc: '게스트 액세스 또는 Slack Connect를 사용하여 외부 파트너와 협업하는 올바른 방법을 선택하여 승인 및 관리 체계를 설정하세요.',
    href: 'https://help.salesforce.com/s/accelerator-view?id=aW1ed0000009da4CAA&language=en_US',
  },
];

export default function CoachingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="px-6 md:px-12 pt-14 pb-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #3C2A6B 60%, #635BFF 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(circle at 85% 15%, rgba(99,91,255,0.5) 0%, transparent 55%)' }}
        />
        <div className="relative max-w-5xl">
          <HeroBadge>Slack 지원</HeroBadge>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight">Cohort &amp; Expert Coaching</h1>
          <p className="text-white/70 leading-relaxed max-w-2xl">
            론치 지원이 필요하신가요?<br />
            관리자 온보딩은 <strong className="text-white/90">Cohort</strong>, 맞춤 지원은{' '}
            <strong className="text-white/90">Expert Coaching(전문가 코칭)</strong>으로 신청할 수 있습니다.
          </p>
        </div>
      </div>

      <div className="px-6 md:px-12 py-12 max-w-5xl">
        {/* 프로그램 비교 */}
        <SectionLabel color="#635BFF" text="어떤 지원이 필요하신가요?" />
        <div className="grid md:grid-cols-2 gap-5 mb-14">
          {/* Cohort */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-9 h-9 rounded-xl bg-[#635BFF]/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#635BFF]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </span>
              <h3 className="text-lg font-bold text-gray-900">Cohort</h3>
            </div>
            <p className="text-sm text-[#635BFF] font-semibold mb-4">Slack 론치 시리즈 · 그룹 관리자 세션</p>
            <ul className="space-y-2.5 text-sm text-gray-600 flex-1">
              <CompareItem>여러 고객이 함께 참여하는 <strong className="text-gray-900">그룹 세션</strong></CompareItem>
              <CompareItem><strong className="text-gray-900">관리자 세션</strong> 중심으로 운영 · 월 2회</CompareItem>
              <CompareItem>Ent+ · Biz+ 관리자 세션, 마이그레이션 사전작업 가이드 제공</CompareItem>
            </ul>
            <a
              href={TRAILHEAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#635BFF] text-white rounded-lg text-sm font-semibold hover:bg-[#4F46E5] transition-colors"
            >
              Cohort 신청
              <ExternalIcon />
            </a>
          </div>

          {/* Expert Coaching */}
          <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm flex flex-col">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-9 h-9 rounded-xl bg-[#007a5a]/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-[#007a5a]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </span>
              <h3 className="text-lg font-bold text-gray-900">Expert Coaching</h3>
            </div>
            <p className="text-sm text-[#007a5a] font-semibold mb-4">ExC 전문가 코칭 · 맞춤형 지원</p>
            <ul className="space-y-2.5 text-sm text-gray-600 flex-1">
              <CompareItem color="#007a5a">주제별 전문가의 <strong className="text-gray-900">1:1 맞춤 코칭</strong></CompareItem>
              <CompareItem color="#007a5a">개별 니즈에 맞춰 주제·일정 선택</CompareItem>
              <CompareItem color="#007a5a">카탈로그에서 원하는 세션을 직접 신청</CompareItem>
            </ul>
            <a
              href={EXPERT_COACHING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-[#007a5a] text-white rounded-lg text-sm font-semibold hover:bg-[#006048] transition-colors"
            >
              Expert Coaching 신청
              <ExternalIcon />
            </a>
          </div>
        </div>

        {/* Cohort 일정 · 마이그레이션 사전 준비 (병렬) */}
        <div className="grid lg:grid-cols-2 gap-x-8 gap-y-10 mb-14">
          {/* Cohort 월간 운영 일정 */}
          <div>
            <SectionLabel color="#635BFF" text="Cohort 월간 운영 일정" plain />
            <p className="text-sm text-gray-600 leading-relaxed mb-4 min-h-[46px]">
              이 일정에서 <strong className="text-gray-900">Ent+ 세션(Slack 론치 시리즈 - COH006K-E)</strong>을 신청해주세요.<br />
              신청은 <strong className="text-gray-900">세션 시작일 2일 전 18:00</strong>까지 가능합니다.
            </p>
            <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm mb-3">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200 text-left">
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider w-20">주차</th>
                    <th className="px-3 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider w-14">요일</th>
                    <th className="px-4 py-3 font-semibold text-gray-500 text-xs uppercase tracking-wider">세션</th>
                  </tr>
                </thead>
                <tbody>
                  {schedule.map((row, i) => (
                    <tr
                      key={`${row.week}-${row.day}`}
                      className={i < schedule.length - 1 ? 'border-b border-gray-100' : ''}
                    >
                      <td className="px-4 py-3 font-semibold text-gray-900">{row.week}</td>
                      <td className="px-3 py-3 text-gray-600">{row.day}</td>
                      <td className="px-4 py-3">
                        <span className="flex items-center gap-2">
                          <span
                            className="inline-flex items-center text-[11px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                            style={
                              row.plan === 'ent'
                                ? { color: '#635BFF', background: 'rgba(99,91,255,0.1)' }
                                : { color: '#007a5a', background: 'rgba(0,122,90,0.1)' }
                            }
                          >
                            {row.plan === 'ent' ? 'Ent+' : 'Biz+'}
                          </span>
                          <span className="text-gray-700">{row.session}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-400">
              2주 주기로 반복되며, 정확한 날짜와 신청은 Trailhead Academy 카탈로그에서 확인하세요.
            </p>
          </div>

          {/* Ent+ 마이그레이션 사전 준비 */}
          <div>
            <SectionLabel color="#635BFF" text="Ent+ 마이그레이션 사전 준비" plain />
            <p className="text-sm text-gray-600 leading-relaxed mb-4 min-h-[46px]">
              세션 당일 함께 진행할 수 있도록, 아래 항목을 <strong className="text-gray-900">미리 준비</strong>한 상태로 참석해 주세요.
            </p>
            <div className="space-y-2.5">
              {prepMail.map((item) => (
                <Link
                  key={item.n}
                  href={item.href}
                  className="group flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 shadow-sm hover:border-[#635BFF]/40 hover:shadow-md transition-all"
                >
                  <span className="w-7 h-7 rounded-full bg-[#635BFF] text-white text-xs font-bold flex items-center justify-center flex-shrink-0">
                    {item.n}
                  </span>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm leading-snug">{item.title}</h4>
                    <p className="text-xs text-gray-500 leading-snug mt-0.5">{item.desc}</p>
                  </div>
                  <span className="flex-shrink-0 inline-flex items-center gap-1 text-xs font-medium text-[#635BFF]">
                    <span className="hidden sm:inline">{item.cta}</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Expert Coaching 세션 카탈로그 */}
        <SectionLabel color="#007a5a" text="Expert Coaching 세션 카탈로그" plain />
        <p className="text-sm text-gray-600 leading-relaxed mb-5">
          Expert Coaching에서 신청할 수 있는 Slack 전문가 코칭 세션입니다. 필요한 주제를 선택해{' '}
          <a href={EXPERT_COACHING_URL} target="_blank" rel="noopener noreferrer" className="text-[#007a5a] font-medium hover:underline">
            Expert Coaching 카탈로그
          </a>
          에서 신청하세요.<br />
          모든 세션은{' '}
          <span className="font-semibold text-gray-900">🖥 비대면(온라인)</span>으로 진행되며{' '}
          <span className="font-semibold text-gray-900">⏱ 세션당 약 1시간</span> 소요됩니다.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-5">
          {coachingSessions.map((s) => (
            <div
              key={s.title}
              className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm flex flex-col hover:shadow-md hover:border-gray-300 transition-all"
            >
              <div className="flex items-center gap-1.5 mb-3">
                <SlackMark />
                <span className="text-xs font-medium text-gray-400">슬랙</span>
              </div>
              <h4 className="font-bold text-gray-900 text-[15px] mb-2 leading-snug">{s.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed flex-1">{s.desc}</p>
              <a
                href={s.href ?? EXPERT_COACHING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#007a5a] hover:underline"
              >
                세션 신청
                <ExternalIcon />
              </a>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400">
          세션 구성과 제공 언어는 변경될 수 있으며, 최신 목록과 신청은 Expert Coaching 카탈로그에서 확인하세요.
        </p>
      </div>
    </div>
  );
}

function SectionLabel({ color, text, plain = false }: { color: string; text: string; plain?: boolean }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
      <h2 className={`text-sm font-bold tracking-wider text-gray-500 ${plain ? '' : 'uppercase'}`}>{text}</h2>
    </div>
  );
}

function CompareItem({ children, color = '#635BFF' }: { children: React.ReactNode; color?: string }) {
  return (
    <li className="flex items-start gap-2">
      <svg
        className="w-4 h-4 flex-shrink-0 mt-0.5"
        style={{ color }}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2.5}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
      <span className="leading-relaxed">{children}</span>
    </li>
  );
}

function SlackMark() {
  return (
    <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 54 54" fill="none" aria-hidden="true">
      <path d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386" fill="#36C5F0" />
      <path d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387" fill="#2EB67D" />
      <path d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386" fill="#ECB22E" />
      <path d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.249m14.336 0v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.249a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387" fill="#E01E5A" />
    </svg>
  );
}

function ExternalIcon() {
  return (
    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
    </svg>
  );
}
