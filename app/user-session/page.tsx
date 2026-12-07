'use client';

import { useEffect, useMemo, useState } from 'react';
import HeroBadge from '@/components/HeroBadge';

/* ============================================================================
   사용자 세션 데이터
   - quests: 주제(단계)별 묶음. 한 주제에 영상이 여러 개일 수 있음(예: 캔버스, 리스트).
   - 각 video: title(부제), youtubeId(유튜브 영상 ID), duration(선택, 표시용)
   ▼ 실제 19개 영상이 확정되면 아래 QUESTS 배열만 교체하면 됩니다.
     youtubeId = 유튜브 주소 https://youtu.be/XXXXXXXXXXX 의 XXXXXXXXXXX 부분
   ========================================================================== */
type Video = { id: string; title: string; youtubeId: string; duration?: string };
type Quest = { key: string; title: string; subtitle: string; videos: Video[] };

const QUESTS: Quest[] = [
  {
    key: 'basics',
    title: '기본기 다지기',
    subtitle: '처음 쓴다면 여기부터 — 화면·채널·소통',
    videos: [
      { id: 'b1', title: '기본 화면 완전 정복 (처음 쓴다면?)', youtubeId: 'ZwN3uqTftRg' },
      { id: 'b2', title: '채널 완전 정복 — 기초부터 운영 팁까지', youtubeId: 'eB2IsMnsf1c' },
      { id: 'b3', title: '스레드 & 멘션으로 깔끔하게 소통하기', youtubeId: '2sLmoR_zwrU' },
      { id: 'b4', title: '섹션으로 사이드바 정리 + 다수 멤버 초대', youtubeId: 'OhzOjEM8Z4s' },
    ],
  },
  {
    key: 'tools',
    title: '검색 & 소통 도구',
    subtitle: '검색·허들·꿀팁으로 더 빠르게',
    videos: [
      { id: 't1', title: '검색 완전 정복 — 파일 내용·AI 검색까지', youtubeId: 'AZjAe-FWEhA' },
      { id: 't2', title: '허들 완전 정복 — 바로 소통 + AI 요약', youtubeId: 'OY_bf3RbUfU' },
      { id: 't3', title: '꿀팁 모음 — 나중에·환경설정·VIP', youtubeId: 'PDNi3wM5VcA' },
    ],
  },
  {
    key: 'canvas',
    title: '캔버스',
    subtitle: 'Slack 안에서 문서 작성·공유 (2편)',
    videos: [
      { id: 'c1', title: '캔버스 완전 정복 — 문서 작성 & 팀 공유', youtubeId: 'WUCOb-wEqlA' },
      { id: 'c2', title: '캔버스 권한 설정 (필수!) 🚨', youtubeId: '4i3YnqB1Iho' },
    ],
  },
  {
    key: 'list',
    title: '리스트',
    subtitle: '엑셀 없이 업무 현황 관리 (2편)',
    videos: [
      { id: 'l1', title: '리스트 완전 정복 — 업무 현황 한눈에', youtubeId: 'bvFYCuCNl8s' },
      { id: 'l2', title: '리스트 칸반 보드로 프로젝트 관리', youtubeId: 'juX0ePr63QU' },
    ],
  },
  {
    key: 'workflow',
    title: '워크플로우 자동화',
    subtitle: '코딩 없이 업무 자동화 (5편)',
    videos: [
      { id: 'w1', title: '워크플로우로 업무 자동화 (비개발자도 OK)', youtubeId: 'xFENsqtvRIU' },
      { id: 'w2', title: '전자 결재 워크플로우 5분 완성', youtubeId: 'WfFYVn282tk' },
      { id: 'w3', title: '구글 시트 업데이트 — 올바른 설정 방법', youtubeId: 'a1wZw_uEUFE' },
      { id: 'w4', title: '신입사원 온보딩 자동화', youtubeId: 'qoBvRbNUnxw' },
      { id: 'w5', title: "'이 단어' 올라오면 자동 비상대책방 만들기", youtubeId: 'OkPQ3fJGHr4' },
    ],
  },
  {
    key: 'ai',
    title: 'AI 활용',
    subtitle: 'Slack AI로 요약·검색·어시스턴트 (3편)',
    videos: [
      { id: 'a1', title: 'AI 기능 완전 정복 — 채널 요약·허들 노트', youtubeId: 'GYIxQ3LaD9A' },
      { id: 'a2', title: 'AI 검색 — 메시지 설명·캔버스 AI·Enterprise Search', youtubeId: '3JupKoYPVTo' },
      { id: 'a3', title: '슬랙봇 완전 정복 — 나만의 AI 어시스턴트', youtubeId: '34yFwOZWgPE' },
    ],
  },
];

const STORAGE_KEY = 'slack-user-session-progress-v1';

export default function UserSessionPage() {
  const allIds = useMemo(() => QUESTS.flatMap((q) => q.videos.map((v) => v.id)), []);
  const [done, setDone] = useState<Record<string, boolean>>({});
  const [openVideo, setOpenVideo] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  // localStorage 불러오기
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setDone(JSON.parse(raw));
    } catch {}
    setLoaded(true);
  }, []);

  // localStorage 저장
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(done));
    } catch {}
  }, [done, loaded]);

  const doneCount = allIds.filter((id) => done[id]).length;
  const total = allIds.length;
  const pct = total ? Math.round((doneCount / total) * 100) : 0;

  const toggle = (id: string) =>
    setDone((prev) => ({ ...prev, [id]: !prev[id] }));

  const questDone = (q: Quest) => q.videos.every((v) => done[v.id]);
  const questCount = (q: Quest) => q.videos.filter((v) => done[v.id]).length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div
        className="px-6 md:px-12 pt-14 pb-12 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0A2540 0%, #3C2A6B 60%, #635BFF 100%)' }}
      >
        <div className="absolute inset-0 opacity-30" style={{ background: 'radial-gradient(circle at 85% 15%, rgba(99,91,255,0.5) 0%, transparent 55%)' }} />
        <div className="relative max-w-4xl">
          <HeroBadge>사용자 세션</HeroBadge>
          <h1 className="text-4xl font-bold text-white mb-3 tracking-tight mt-1">사용자 세션</h1>
          <p className="text-white/70 leading-relaxed">
            주제별 영상을 하나씩 보며 Slack 활용법을 익혀보세요.<br />
            원하는 주제부터 바로 골라 시청할 수 있습니다.
          </p>

          {/* 전체 진행률 */}
          <div className="mt-6 max-w-md">
            <div className="flex items-center justify-between text-white/80 text-sm mb-2">
              <span className="font-semibold">전체 진행률</span>
              <span className="font-bold text-white">{doneCount} / {total} · {pct}%</span>
            </div>
            <div className="h-2.5 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ width: `${pct}%`, background: 'linear-gradient(90deg, #0EA5E9, #635BFF)' }}
              />
            </div>
            {pct === 100 && total > 0 && (
              <p className="mt-2 text-sm font-semibold text-emerald-300">🎉 모든 세션을 완료했어요!</p>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 md:px-12 py-12 max-w-4xl space-y-5">
        {QUESTS.map((q, qi) => {
          const complete = questDone(q);
          return (
            <section key={q.key} className="rounded-2xl border border-gray-200 bg-white overflow-hidden">
              {/* Quest header */}
              <div className="flex items-center gap-3.5 px-5 py-4 border-b border-gray-100">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 font-bold text-[15px] transition-colors ${
                    complete ? 'bg-emerald-500 text-white' : 'bg-[#635BFF] text-white'
                  }`}
                >
                  {complete ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    qi + 1
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h2 className="font-bold text-gray-900 text-[16px] leading-tight">{q.title}</h2>
                  <p className="text-[13px] text-gray-500 mt-0.5">{q.subtitle}</p>
                </div>
                <span
                  className={`text-[12px] font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${
                    complete ? 'bg-emerald-50 text-emerald-600' : 'bg-gray-100 text-gray-500'
                  }`}
                >
                  {questCount(q)}/{q.videos.length}
                </span>
              </div>

              {/* Videos */}
              <ul className="divide-y divide-gray-100">
                {q.videos.map((v) => {
                  const isOpen = openVideo === v.id;
                  const isDone = !!done[v.id];
                  return (
                    <li key={v.id}>
                      <div className="flex items-center gap-3 px-5 py-3">
                        {/* 완료 체크 */}
                        <button
                          type="button"
                          onClick={() => toggle(v.id)}
                          aria-label={isDone ? '완료 해제' : '완료 표시'}
                          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                            isDone
                              ? 'bg-emerald-500 border-emerald-500 text-white'
                              : 'border-gray-300 text-transparent hover:border-[#635BFF]'
                          }`}
                        >
                          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </button>

                        {/* 제목 + 열기 */}
                        <button
                          type="button"
                          onClick={() => setOpenVideo(isOpen ? null : v.id)}
                          className="flex-1 min-w-0 flex items-center gap-2 text-left"
                        >
                          <span className={`flex-1 min-w-0 text-[14px] font-medium truncate ${isDone ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                            {v.title}
                          </span>
                          {v.duration && <span className="text-[12px] text-gray-400 flex-shrink-0">{v.duration}</span>}
                          <svg
                            className={`w-4 h-4 flex-shrink-0 text-gray-400 transition-transform ${isOpen ? 'rotate-90' : ''}`}
                            fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </button>
                      </div>

                      {/* 임베드 영상 */}
                      {isOpen && (
                        <div className="px-5 pb-4">
                          <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm bg-black max-w-full md:max-w-[82%] aspect-video">
                            <iframe
                              className="w-full h-full"
                              src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}?rel=0`}
                              title={v.title}
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                              referrerPolicy="strict-origin-when-cross-origin"
                              allowFullScreen
                            />
                          </div>
                          {!isDone && (
                            <button
                              type="button"
                              onClick={() => toggle(v.id)}
                              className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#635BFF] hover:underline"
                            >
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                              다 봤어요 · 완료 표시
                            </button>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}

        {/* 진행률 초기화 */}
        {doneCount > 0 && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setDone({})}
              className="text-[13px] text-gray-400 hover:text-gray-600 hover:underline"
            >
              진행 상황 초기화
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
