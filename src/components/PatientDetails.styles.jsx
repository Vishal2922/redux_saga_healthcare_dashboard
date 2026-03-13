import styled from "styled-components";

export const DetailsCard = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 4px 24px rgba(15, 23, 42, 0.07);
  border: 1px solid #e8f0fe;
  overflow: hidden;
  height: fit-content;
  position: sticky;
  top: 24px;
`;

export const DetailsHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 18px 20px 14px;
  background: linear-gradient(120deg, #f0f7ff 0%, #fafbff 100%);
  border-bottom: 1px solid #e8f0fe;
`;

export const PatientAvatar = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 900;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3);
  font-family: "Georgia", serif;
`;

export const PatientFullName = styled.h3`
  margin: 0;
  font-size: 17px;
  font-weight: 800;
  color: #0a2540;
  font-family: "Georgia", serif;
`;

export const PatientMetaText = styled.p`
  margin: 3px 0 0;
  font-size: 12px;
  color: #64748b;
`;

export const Section = styled.div`
  padding: 14px 20px 10px;
  border-bottom: 1px solid #f8fafc;

  &:last-child {
    border-bottom: none;
  }
`;

export const SectionLabel = styled.h4`
  margin: 0 0 10px;
  font-size: 11px;
  font-weight: 700;
  color: #94a3b8;
  text-transform: uppercase;
  letter-spacing: 0.07em;
`;

export const VitalsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

export const VitalCard = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  background: #f8fafc;
  border-radius: 10px;
  border: 1px solid #f1f5f9;
`;

export const VitalIcon = styled.span`
  font-size: 20px;
`;

export const VitalValue = styled.p`
  margin: 0;
  font-weight: 800;
  font-size: 13px;
  color: #0a2540;
`;

export const VitalLabel = styled.p`
  margin: 2px 0 0;
  font-size: 10px;
  color: #94a3b8;
  font-weight: 600;
  text-transform: uppercase;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
`;

export const InfoItem = styled.div`
  background: #f8fafc;
  border-radius: 8px;
  padding: 10px 12px;
`;

export const InfoLabel = styled.p`
  margin: 0;
  font-size: 10px;
  color: #94a3b8;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`;

export const InfoValue = styled.p`
  margin: 3px 0 0;
  font-size: 13px;
  color: #0a2540;
  font-weight: 700;
`;

export const NotesBox = styled.div`
  background: #f8fafc;
  border-radius: 10px;
  padding: 12px 14px;
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
  border: 1px solid #f1f5f9;
`;

export const EmptyBox = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 52px 20px;
  gap: 10px;
  text-align: center;
`;

export const CancelNote = styled.div`
  margin: 0 20px 20px;
  padding: 10px 14px;
  background: #eff6ff;
  border-radius: 8px;
  font-size: 11.5px;
  color: #1e40af;
  line-height: 1.6;
  border: 1px solid #bfdbfe;
`;