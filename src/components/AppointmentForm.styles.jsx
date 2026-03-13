import styled from "styled-components";

export const FormCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(15, 23, 42, 0.07);
  border: 1px solid #e8f0fe;
  overflow: hidden;
  max-width: 980px;
  margin: 0 auto;
`;

export const NetworkBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 8px 20px;
  border-bottom: 1px solid;
  font-size: 12px;
  font-weight: 600;
  background: ${({ $online }) => ($online ? "#f0fdf4" : "#fffbeb")};
  color: ${({ $online }) => ($online ? "#166534" : "#92400e")};
  border-color: ${({ $online }) => ($online ? "#86efac" : "#fcd34d")};
  transition: all 0.3s;
`;

export const NetworkDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $online }) => ($online ? "#22c55e" : "#f59e0b")};
  box-shadow: ${({ $online }) =>
    $online ? "0 0 0 3px #bbf7d0" : "0 0 0 3px #fde68a"};
  display: inline-block;
  transition: all 0.3s;
`;

export const FormHeader = styled.div`
  padding: 14px 20px 12px;
  border-bottom: 1px solid #f1f5f9;
  background: linear-gradient(120deg, #f0f7ff 0%, #fafbff 100%);
`;

export const FormTitle = styled.h2`
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: #0a2540;
  font-family: "Georgia", serif;
`;

export const FormSubtitle = styled.p`
  margin: 3px 0 0;
  font-size: 11px;
  color: #64748b;
`;

export const FormBody = styled.div`
  padding: 16px 20px 12px;
`;

export const SectionDivider = styled.div`
  font-size: 11px;
  font-weight: 800;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 6px 0 10px;
  display: flex;
  align-items: center;
  gap: 6px;

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #f1f5f9;
  }
`;

export const AppointmentsPanel = styled.div`
  border-top: 1px solid #f1f5f9;
  padding: 14px 20px 16px;
  background: #fafbff;
`;

export const PanelTitle = styled.h3`
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 800;
  color: #0a2540;
  font-family: "Georgia", serif;
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const QueueBanner = styled.div`
  background: #fffbeb;
  border: 1px solid #fde68a;
  border-radius: 8px;
  padding: 8px 14px;
  margin-bottom: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: #92400e;
  font-weight: 600;
`;