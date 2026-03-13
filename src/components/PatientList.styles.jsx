import styled from "styled-components";

export const ListCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(15, 23, 42, 0.07);
  border: 1px solid #e8f0fe;
  overflow: hidden;
`;

export const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 24px 16px;
  background: linear-gradient(120deg, #f0f7ff 0%, #fafbff 100%);
  border-bottom: 1px solid #e8f0fe;
`;

export const TitleGroup = styled.div``;

export const CardTitle = styled.h2`
  margin: 0;
  font-size: 19px;
  font-weight: 800;
  color: #0a2540;
  font-family: "Georgia", serif;
  letter-spacing: -0.3px;
`;

export const CardSubtitle = styled.p`
  margin: 4px 0 0;
  font-size: 12px;
  color: #64748b;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

export const AvatarCell = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const AvatarCircle = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 11px;
  font-weight: 800;
  flex-shrink: 0;
  box-shadow: 0 2px 8px rgba(99, 102, 241, 0.28);
`;

export const PatientNameText = styled.span`
  font-weight: 700;
  color: #0a2540;
  font-size: 13.5px;
`;

export const PatientIdText = styled.div`
  font-size: 11px;
  color: #94a3b8;
`;

export const PaginationBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 24px;
  border-top: 1px solid #f1f5f9;
  background: #f8fafc;
  flex-wrap: wrap;
  gap: 10px;
`;

export const PageInfoText = styled.span`
  font-size: 13px;
  color: #475569;
  font-weight: 500;
`;

export const LoadingBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 64px 20px;
  gap: 14px;
`;

export const ErrorBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 20px;
  background: #fff5f5;
  margin: 16px;
  border-radius: 12px;
`;