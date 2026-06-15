import styled from 'styled-components';

// 공용 UI 프리미티브 (분홍 포인트)
export const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  display: flex;
  align-items: center;
  gap: 10px;
  height: 52px;
  padding: 0 16px;
  background: ${({ theme }) => theme.color.base};
  border-bottom: 1px solid ${({ theme }) => theme.color.line};
  font-size: ${({ theme }) => theme.font.lg};
  font-weight: 700;
`;

export const Page = styled.div`
  padding: 16px;
`;

export const Section = styled.section`
  margin-bottom: 22px;
`;

export const SectionTitle = styled.h2`
  font-size: ${({ theme }) => theme.font.md};
  font-weight: 700;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: ${({ theme }) => theme.color.textStrong};
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.color.base};
  border: 1px solid ${({ theme }) => theme.color.line};
  border-radius: ${({ theme }) => theme.radius.md};
  box-shadow: ${({ theme }) => theme.shadow.card};
  padding: 16px;
`;

export const PrimaryButton = styled.button`
  width: 100%;
  height: 52px;
  border-radius: ${({ theme }) => theme.radius.md};
  background: ${({ theme, disabled }) => (disabled ? '#F0C6D4' : theme.color.primary)};
  color: #fff;
  font-size: ${({ theme }) => theme.font.md};
  font-weight: 700;
  transition: background 0.15s;
  &:active { background: ${({ theme }) => theme.color.primaryDark}; }
`;

export const Chip = styled.button`
  padding: 9px 16px;
  border-radius: ${({ theme }) => theme.radius.pill};
  border: 1.5px solid ${({ theme, $on }) => ($on ? theme.color.primary : theme.color.line)};
  background: ${({ theme, $on }) => ($on ? theme.color.primaryLight : theme.color.base)};
  color: ${({ theme, $on }) => ($on ? theme.color.primaryDark : theme.color.textBody)};
  font-weight: ${({ $on }) => ($on ? 700 : 500)};
  font-size: ${({ theme }) => theme.font.base};
`;

export const Price = styled.span`
  color: ${({ theme }) => theme.color.primary};
  font-weight: 800;
`;

export const Stars = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  color: ${({ theme }) => theme.color.star};
  font-weight: 700;
  svg { display: block; }
`;
