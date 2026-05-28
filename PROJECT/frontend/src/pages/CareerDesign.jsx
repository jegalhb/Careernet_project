import React, { useState } from 'react';

const CareerDesign = () => {
    const [step, setStep] = useState(1); // 1: 적성검사, 2: 결과리스트, 3: 직업탐색
    const [isLoggedIn, setIsLoggedIn] = useState(false); // 로그인 상태 시뮬레이션

    return (
        <div className="career-design-wrap" style={{ padding: '2rem', maxWidth: '1000px', margin: '0 auto' }}>

            {/* 스텝퍼 (현재 단계 표시) */}
            <div className="stepper" style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
                {[1, 2, 3].map((num) => (
                    <button
                        key={num}
                        onClick={() => setStep(num)}
                        style={{
                            padding: '10px 30px',
                            borderRadius: '20px',
                            border: 'none',
                            background: step === num ? '#2563eb' : '#e5e7eb',
                            color: step === num ? '#fff' : '#6b7280',
                            fontWeight: step === num ? 'bold' : 'normal',
                            cursor: 'pointer'
                        }}
                    >
                        {num}. {num === 1 ? '적성 검사' : num === 2 ? '결과 리스트' : '직업 탐색'}
                    </button>
                ))}
            </div>

            {/* --- 1단계: 적성 검사 --- */}
            {step === 1 && (
                <div style={{ textAlign: 'center', padding: '50px 0' }}>
                    <h2>적성 흥미 검사</h2>
                    <p>나의 성향을 파악하여 최적의 진로를 찾아보세요.</p>
                    <button className="ld-btn-main" onClick={() => setStep(2)}>검사 시작하기</button>
                </div>
            )}

            {/* --- 2단계: 결과 리스트 (도표와 글) --- */}
            {step === 2 && (
                <div>
                    <h2>진단 결과 분석</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', marginTop: '20px' }}>
                        {/* 좌측: 도표 */}
                        <div style={{ background: '#f9fafb', padding: '20px', borderRadius: '15px' }}>
                            <h3>성향 점수 도표</h3>
                            {[{n:'현실형',v:85},{n:'탐구형',v:92},{n:'예술형',v:40}].map(item => (
                                <div key={item.n} style={{ margin: '15px 0' }}>
                                    <div style={{ display:'flex', justifyContent:'space-between' }}><span>{item.n}</span><span>{item.v}점</span></div>
                                    <div style={{ background:'#ddd', height:'8px', borderRadius:'4px' }}><div style={{ width:item.v+'%', background:'#2563eb', height:'8px', borderRadius:'4px' }}/></div>
                                </div>
                            ))}
                        </div>
                        {/* 우측: 분석 글 */}
                        <div>
                            <h3>왜 AI 엔지니어가 추천되었나요?</h3>
                            <p>귀하의 높은 탐구형 점수와 논리적 사고력은 복잡한 데이터 모델을 다루는 AI 엔지니어 직무와 가장 높은 상관관계를 보입니다.</p>
                            <h4 style={{ marginTop: '20px' }}>추후 발전 방향</h4>
                            <p>수학적 기초 역량을 쌓고, 실무 프로젝트 경험을 위해 오픈소스 컨트리뷰션 활동을 시작하세요.</p>
                        </div>
                    </div>
                    <button onClick={() => setStep(3)} style={{ marginTop: '30px' }} className="ld-btn-main">상세 직업 탐색 이동</button>
                </div>
            )}

            {/* --- 3단계: 직업 탐색 (좌측 실무자 컴포넌트) --- */}
            {step === 3 && (
                <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '40px' }}>
                    {/* 중앙 좌측: 실무자 정보 */}
                    <aside style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '15px', height: 'fit-content' }}>
                        <div style={{ width: '100px', height: '100px', background: '#eee', borderRadius: '50%', margin: '0 auto 15px' }} />
                        <h3 style={{ textAlign: 'center' }}>김현직 멘토</h3>
                        <p style={{ textAlign: 'center', fontSize: '13px' }}>Senior AI Engineer</p>
                        <hr style={{ margin: '15px 0' }} />
                        <ul style={{ fontSize: '13px', paddingLeft: '20px', lineHeight: '2' }}>
                            <li><strong>연혁:</strong> 테크코프 10년차</li>
                            <li><strong>자격증:</strong> 정보처리기사, AWS ML</li>
                            <li><strong>경력:</strong> AI 모델링 총괄</li>
                            <li><strong>포부:</strong> 기술로 세상을 연결합니다.</li>
                        </ul>
                    </aside>

                    {/* 중앙 우측: 상세 정보 및 로그인 조건부 로드맵 */}
                    <main>
                        <h1>AI 엔지니어 상세 직무</h1>
                        <p>직무에 대한 상세 설명이 들어가는 영역입니다...</p>

                        {isLoggedIn ? (
                            <div style={{ marginTop: '40px', background: '#eff6ff', padding: '20px', borderRadius: '10px' }}>
                                <h3>[나의 진로 로드맵]</h3>
                                <p>1단계: 완료 / 2단계: 진행중</p>
                            </div>
                        ) : (
                            <div style={{ marginTop: '40px', padding: '20px', border: '1px dashed #aaa', textAlign: 'center' }}>
                                로그인 시 나의 진로 로드맵을 확인하실 수 있습니다.
                            </div>
                        )}
                    </main>
                </div>
            )}
        </div>
    );
};

export default CareerDesign;