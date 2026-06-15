import { useState, useMemo } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Header, Page, Section, SectionTitle, Card, Chip, PrimaryButton, Price } from '../components/ui';
import { GRADES, perSession, won, calcSettlement } from '../domain/pricing';
import { createRequest } from '../services/careService';

export default function RequestPage() {
  const nav = useNavigate();
  const [gradeKey, setGradeKey] = useState('standard');
  const [sessions, setSessions] = useState(null);
  const [hospital, setHospital] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const grade = GRADES[gradeKey];
  const selected = useMemo(
    () => grade.options.find((o) => o.sessions === sessions) || null,
    [grade, sessions]
  );
  const settlement = selected ? calcSettlement(selected.total) : null;
  const canSubmit = selected && hospital && date && time;

  const pickGrade = (k) => { setGradeKey(k); setSessions(null); };

  const submit = async () => {
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    const payload = {
      grade: gradeKey, gradeName: grade.name, hours: grade.hours,
      sessions, total: selected.total, perSession: perSession(selected.total, sessions),
      hospital, date, time, note,
      ...settlement, // feeRate, platformFee, managerPayout
    };
    const res = await createRequest(payload);
    setSubmitting(false);
    alert(
      `요청이 등록됐어요!\n\n${grade.name} ${grade.hours}시간 · ${sessions}회\n결제금액 ${won(selected.total)}\n\n매니저 1명이 ${sessions}회 전부 동행해요(고정).\n지원이 들어오면 알려드릴게요.` +
      (res.mock ? '\n\n(데모: Firebase 미연결 — 저장 생략)' : '')
    );
    nav('/applications');
  };

  return (
    <>
      <Header><Back onClick={() => nav(-1)}>‹</Back> 병원동행 요청</Header>
      <Page>
        {/* Step 1 — 등급 */}
        <Section>
          <SectionTitle>① 어떤 진료인가요?</SectionTitle>
          {Object.values(GRADES).map((g) => (
            <GradeCard key={g.key} $on={g.key === gradeKey} onClick={() => pickGrade(g.key)}>
              <div className="row">
                <strong>{g.name}</strong>
                <span className="hours">{g.hours}시간/회</span>
              </div>
              <p className="desc">{g.desc}</p>
            </GradeCard>
          ))}
        </Section>

        {/* Step 2 — 회차 → 정찰가 자동 */}
        <Section>
          <SectionTitle>② 회차 선택</SectionTitle>
          <Chips>
            {grade.options.map((o) => (
              <Chip key={o.sessions} $on={o.sessions === sessions} onClick={() => setSessions(o.sessions)}>
                {o.sessions}회
              </Chip>
            ))}
          </Chips>
          {selected && (
            <PriceBox>
              <div className="line">
                <span>{grade.name} {grade.hours}시간 · {sessions}회</span>
                <Price>{won(selected.total)}</Price>
              </div>
              <div className="sub">회당 {won(perSession(selected.total, sessions))} · VAT 포함</div>
              <div className="fixed">매니저 1명이 {sessions}회 전부 고정 동행</div>
            </PriceBox>
          )}
        </Section>

        {/* Step 3 — 병원/일정 */}
        <Section>
          <SectionTitle>③ 병원 · 일정</SectionTitle>
          <Field placeholder="병원명 (예: ○○대학병원)" value={hospital} onChange={(e) => setHospital(e.target.value)} />
          <Row>
            <Field type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <Field type="time" value={time} onChange={(e) => setTime(e.target.value)} />
          </Row>
        </Section>

        {/* Step 4 — 메모 */}
        <Section>
          <SectionTitle>④ 특이사항 (선택)</SectionTitle>
          <Area placeholder="휠체어 필요, 보청기 착용, 거동 정도 등" value={note} onChange={(e) => setNote(e.target.value)} />
        </Section>
      </Page>

      <Sticky>
        {selected && (
          <div className="amt">결제예정 <Price>{won(selected.total)}</Price></div>
        )}
        <PrimaryButton disabled={!canSubmit || submitting} onClick={submit}>
          {submitting ? '등록 중…' : '요청 등록하기'}
        </PrimaryButton>
      </Sticky>
    </>
  );
}

const Back = styled.button` font-size: 26px; line-height: 1; color: ${({ theme }) => theme.color.textBody}; margin-right: 2px; `;
const GradeCard = styled(Card)`
  margin-bottom: 10px;
  border-color: ${({ theme, $on }) => ($on ? theme.color.primary : theme.color.line)};
  background: ${({ theme, $on }) => ($on ? theme.color.primaryPale : theme.color.base)};
  .row { display: flex; justify-content: space-between; align-items: center; }
  .row strong { font-size: ${({ theme }) => theme.font.md}; }
  .hours { font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.primaryDark}; font-weight: 700; }
  .desc { margin-top: 4px; font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.textSub}; }
`;
const Chips = styled.div` display: flex; gap: 10px; flex-wrap: wrap; `;
const PriceBox = styled.div`
  margin-top: 14px; padding: 16px;
  background: ${({ theme }) => theme.color.primaryPale};
  border-radius: ${({ theme }) => theme.radius.md};
  .line { display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: ${({ theme }) => theme.font.md}; }
  .sub { margin-top: 4px; font-size: ${({ theme }) => theme.font.sm}; color: ${({ theme }) => theme.color.textSub}; }
  .fixed { margin-top: 10px; font-size: 13px; color: ${({ theme }) => theme.color.primaryDark}; font-weight: 600; }
`;
const Field = styled.input`
  width: 100%; height: 50px; padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.md};
  margin-bottom: 10px; background: #fff;
  &:focus { outline: none; border-color: ${({ theme }) => theme.color.primary}; }
`;
const Row = styled.div` display: flex; gap: 10px; & > * { flex: 1; } `;
const Area = styled.textarea`
  width: 100%; min-height: 90px; padding: 14px;
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.md}; resize: none;
  &:focus { outline: none; border-color: ${({ theme }) => theme.color.primary}; }
`;
const Sticky = styled.div`
  position: sticky; bottom: 0;
  padding: 12px 16px calc(12px + env(safe-area-inset-bottom));
  background: ${({ theme }) => theme.color.base};
  border-top: 1px solid ${({ theme }) => theme.color.line};
  .amt { text-align: right; margin-bottom: 8px; font-size: ${({ theme }) => theme.font.base}; }
`;
