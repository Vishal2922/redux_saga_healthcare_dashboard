import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Skeleton, Tag, Button, Descriptions, Alert, Space,
} from "antd";
import {
  CloseOutlined, HeartOutlined, MedicineBoxOutlined,
  UserOutlined, FileTextOutlined,
} from "@ant-design/icons";
import { clearPatientDetails, fetchPatientDetails } from "../redux/actions/patientDetailsActions";
import {
  DetailsCard, DetailsHeader, PatientAvatar, PatientFullName, PatientMetaText,
  Section, SectionLabel, VitalsGrid, VitalCard, VitalIcon, VitalValue, VitalLabel,
  NotesBox, EmptyBox,
} from "./PatientDetails.styles";

const STATUS_COLOR = {
  Admitted: "processing", Outpatient: "success", Discharged: "default", Critical: "error",
};

const PatientDetails = () => {
  const dispatch = useDispatch();
  const { data, loading, error } = useSelector((s) => s.patientDetails);

  if (loading) {
    return (
      <DetailsCard>
        <div style={{ padding: 20 }}>
          <Skeleton avatar active paragraph={{ rows: 6 }} />
          <div style={{ textAlign: "center", marginTop: 12, fontSize: 12, color: "#94a3b8" }}>
            Loading…
          </div>
        </div>
      </DetailsCard>
    );
  }

  if (error) {
    return (
      <DetailsCard>
        <div style={{ padding: 20 }}>
          <Alert
            type="error"
            message="Failed to load patient"
            description={error}
            showIcon
            action={
              <Button size="small" danger
                onClick={() => data && dispatch(fetchPatientDetails(data.id))}>
                Retry
              </Button>
            }
          />
        </div>
      </DetailsCard>
    );
  }

  if (!data) {
    return (
      <DetailsCard>
        <EmptyBox>
          <span style={{ fontSize: 48, opacity: 0.4 }}>🏥</span>
          <h3 style={{ margin: "8px 0 4px", color: "#475569", fontWeight: 700 }}>
            No Patient Selected
          </h3>
          <p style={{ margin: 0, fontSize: 13, color: "#94a3b8" }}>
            Click <strong>View</strong> on any patient to see details
          </p>
        </EmptyBox>
      </DetailsCard>
    );
  }

  const vitals = [
    { icon: "💓", label: "Blood Pressure", value: data.vitals?.bp },
    { icon: "🫀", label: "Pulse", value: data.vitals?.pulse },
    { icon: "🌡️", label: "Temperature", value: data.vitals?.temp },
    { icon: "🫁", label: "SpO₂", value: data.vitals?.spo2 },
  ];

  return (
    <DetailsCard>
      {/* Header */}
      <DetailsHeader>
        <PatientAvatar>
          {data.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
        </PatientAvatar>
        <div style={{ flex: 1 }}>
          <PatientFullName>{data.name}</PatientFullName>
          <PatientMetaText>
            {data.age} yrs · {data.bloodGroup} · {data.ward}
          </PatientMetaText>
          <Space size={4} style={{ marginTop: 4 }}>
            <Tag color={STATUS_COLOR[data.status] || "default"} style={{ borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
              {data.status}
            </Tag>
          </Space>
        </div>
        <Button
          type="text"
          shape="circle"
          icon={<CloseOutlined />}
          size="small"
          onClick={() => dispatch(clearPatientDetails())}
          style={{ color: "#94a3b8" }}
        />
      </DetailsHeader>

      {/* Disease & Doctor Tags */}
      <Section>
        <Space wrap>
          <Tag icon={<MedicineBoxOutlined />} color="orange"
            style={{ borderRadius: 20, fontWeight: 600, fontSize: 12 }}>
            {data.disease}
          </Tag>
          <Tag icon={<UserOutlined />} color="purple"
            style={{ borderRadius: 20, fontWeight: 600, fontSize: 12 }}>
            {data.doctor}
          </Tag>
        </Space>
      </Section>

      {/* Vitals */}
      <Section>
        <SectionLabel><HeartOutlined /> Vitals</SectionLabel>
        <VitalsGrid>
          {vitals.map((v) => v.value && (
            <VitalCard key={v.label}>
              <VitalIcon>{v.icon}</VitalIcon>
              <div>
                <VitalValue>{v.value}</VitalValue>
                <VitalLabel>{v.label}</VitalLabel>
              </div>
            </VitalCard>
          ))}
        </VitalsGrid>
      </Section>

      {/* Medications */}
      {data.medications?.length > 0 && (
        <Section>
          <SectionLabel><MedicineBoxOutlined /> Medications</SectionLabel>
          <Space wrap>
            {data.medications.map((m) => (
              <Tag key={m} color="green" icon={<span>💊</span>}
                style={{ borderRadius: 20, fontWeight: 500, fontSize: 12 }}>
                {m}
              </Tag>
            ))}
          </Space>
        </Section>
      )}

      {/* Patient Info via Ant Design Descriptions */}
      <Section>
        <SectionLabel><UserOutlined /> Patient Info</SectionLabel>
        <Descriptions size="small" column={2} bordered={false}
          labelStyle={{ color: "#94a3b8", fontSize: 11, fontWeight: 700 }}
          contentStyle={{ color: "#0a2540", fontSize: 13, fontWeight: 700 }}>
          <Descriptions.Item label="Admitted On">{data.admittedOn}</Descriptions.Item>
          <Descriptions.Item label="Last Visit">{data.lastVisit}</Descriptions.Item>
          <Descriptions.Item label="Contact">{data.contact}</Descriptions.Item>
          <Descriptions.Item label="Patient ID">#P{String(data.id).padStart(4, "0")}</Descriptions.Item>
        </Descriptions>
      </Section>

      {/* Notes */}
      {data.notes && (
        <Section>
          <SectionLabel><FileTextOutlined /> Clinical Notes</SectionLabel>
          <NotesBox>{data.notes}</NotesBox>
        </Section>
      )}

    </DetailsCard>
  );
};

export default PatientDetails;