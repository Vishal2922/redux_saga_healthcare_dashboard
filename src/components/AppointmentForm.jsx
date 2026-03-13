import React from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Form, Input, InputNumber, Select, DatePicker, TimePicker,
  Button, Tag, Space, Table, Popconfirm, Empty,
  notification, Badge,
} from "antd";
import {
  CalendarOutlined, UserOutlined, MedicineBoxOutlined,
  WifiOutlined, DisconnectOutlined, DeleteOutlined,
  CheckCircleOutlined, ClockCircleOutlined, SyncOutlined,
} from "@ant-design/icons";
import { deleteAppointment, bookAppointment } from "../redux/actions/appointmentActions";
import {
  FormCard, NetworkBanner, NetworkDot, FormHeader, FormTitle, FormSubtitle,
  FormBody, SectionDivider, AppointmentsPanel, PanelTitle, QueueBanner,
} from "./AppointmentForm.styles";

const { Option } = Select;
//const { TextArea } = Input;

const DOCTORS = ["Dr. Smith", "Dr. Patel", "Dr. Lee", "Dr. Chen", "Dr. Garcia"];
const DEPT_LIST = [
  "Cardiology", "Neurology", "Orthopedics", "Pediatrics",
  "Dermatology", "General Medicine", "ENT", "Oncology", "Radiology",
];
const VISIT_TYPE = ["Consultation", "Follow-up", "Emergency", "Routine Checkup", "Lab Test"];

const STATUS_CONFIG = {
  Confirmed: { color: "success", icon: <CheckCircleOutlined /> },
  Queued: { color: "warning", icon: <ClockCircleOutlined /> },
  Synced: { color: "processing", icon: <SyncOutlined spin /> },
};

const AppointmentForm = () => {
  const dispatch = useDispatch();

  // ← changed: s.appointment → s.bookings
  const { appointmentList, offlineQueue, isOnline } = useSelector((s) => s.bookings);

  const [form] = Form.useForm();

  const handleFinish = (values) => {
    const payload = {
      patientName: values.patientName,
      age: values.age,
      phone: values.phone ?? "",
      email: values.email ?? "",
      doctor: values.doctor,
      department: values.department,
      visitType: values.visitType,
      appointmentDate: values.appointmentDate
        ? values.appointmentDate.format("YYYY-MM-DD") : null,
      appointmentTime: values.appointmentTime
        ? values.appointmentTime.format("HH:mm") : null,
      notes: values.notes ?? "",
    };

    dispatch(bookAppointment(payload));
    form.resetFields();

    if (isOnline) {
      notification.success({
        message: "Appointment Booked!",
        description: `${payload.patientName} confirmed with ${payload.doctor} on ${payload.appointmentDate}.`,
        icon: <CheckCircleOutlined style={{ color: "#22c55e" }} />,
        placement: "topRight",
        duration: 4,
      });
    } else {
      notification.warning({
        message: "Saved to Offline Queue",
        description: "Will sync automatically when you reconnect.",
        icon: <ClockCircleOutlined style={{ color: "#f59e0b" }} />,
        placement: "topRight",
        duration: 4,
      });
    }
  };

  const columns = [
    {
      title: "#",
      width: 40,
      render: (_, __, idx) => (
        <span style={{ color: "#94a3b8", fontWeight: 700, fontSize: 11 }}>
          {idx + 1}
        </span>
      ),
    },
    {
      title: "Patient",
      dataIndex: "patientName",
      render: (name) => (
        <Space size={6}>
          <div style={{
            width: 26, height: 26, borderRadius: "50%",
            background: "linear-gradient(135deg,#3b82f6,#6366f1)",
            color: "#fff", display: "inline-flex", alignItems: "center",
            justifyContent: "center", fontSize: 10, fontWeight: 800, flexShrink: 0,
          }}>
            {name?.slice(0, 2).toUpperCase()}
          </div>
          <strong style={{ fontSize: 12, color: "#0a2540" }}>{name}</strong>
        </Space>
      ),
    },
    {
      title: "Doctor",
      dataIndex: "doctor",
      render: (d) => (
        <span style={{ color: "#6366f1", fontWeight: 600, fontSize: 11 }}>{d}</span>
      ),
    },
    {
      title: "Dept",
      dataIndex: "department",
      render: (d) => (
        <Tag color="blue" style={{ borderRadius: 20, fontSize: 10, padding: "0 6px" }}>
          {d}
        </Tag>
      ),
    },
    {
      title: "Date & Time",
      render: (_, rec) => (
        <div>
          <div style={{ fontWeight: 700, fontSize: 11, color: "#0a2540" }}>
            {rec.appointmentDate ?? "—"}
          </div>
          <div style={{ fontSize: 10, color: "#64748b" }}>
            {rec.appointmentTime ?? ""}
          </div>
        </div>
      ),
    },
    {
      title: "Type",
      dataIndex: "visitType",
      render: (v) => (
        <Tag color="purple" style={{ borderRadius: 20, fontSize: 10, padding: "0 6px" }}>
          {v}
        </Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => {
        const cfg = STATUS_CONFIG[s] || STATUS_CONFIG.Confirmed;
        return (
          <Badge
            status={cfg.color}
            text={
              <Tag
                color={cfg.color}
                style={{
                  borderRadius: 20, fontSize: 10,
                  fontWeight: 700, padding: "0 6px", margin: 0,
                }}
              >
                {cfg.icon} {s}
              </Tag>
            }
          />
        );
      },
    },
    {
      title: "",
      width: 40,
      render: (_, rec) => (
        <Popconfirm
          title="Delete this appointment?"
          onConfirm={() => dispatch(deleteAppointment(rec.id))}
          okText="Yes"
          cancelText="No"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            size="small"
            style={{ borderRadius: 6 }}
          />
        </Popconfirm>
      ),
    },
  ];

  return (
    <FormCard>

      {/* ── Network Banner ───────────────────────────────────────────────── */}
      <NetworkBanner $online={isOnline}>
        <NetworkDot $online={isOnline} />
        {isOnline ? <WifiOutlined /> : <DisconnectOutlined />}
        {isOnline
          ? "Online — appointments saved immediately to Redux + localStorage"
          : "Offline — appointments queued, auto-syncs on reconnect"}
        {offlineQueue.length > 0 && (
          <Tag
            color="warning"
            style={{ marginLeft: "auto", borderRadius: 20, fontWeight: 700 }}
          >
            {offlineQueue.length} queued
          </Tag>
        )}
      </NetworkBanner>

      {/* ── Form Header ──────────────────────────────────────────────────── */}
      <FormHeader>
        <FormTitle>
          <CalendarOutlined style={{ marginRight: 8, color: "#3b82f6" }} />
          Book Appointment
        </FormTitle>
        <FormSubtitle>
          Saved to Redux state + localStorage · persists across page reloads
        </FormSubtitle>
      </FormHeader>

      {/* ── Form Body ────────────────────────────────────────────────────── */}
      <FormBody>

        {offlineQueue.length > 0 && (
          <QueueBanner>
            <ClockCircleOutlined style={{ fontSize: 15 }} />
            {offlineQueue.length} appointment(s) queued offline — will sync on reconnect
          </QueueBanner>
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          requiredMark="optional"
          size="middle"
        >
          {/* ── Patient Info ────────────────────────────────────────────── */}
          <SectionDivider>
            <UserOutlined /> Patient Info
          </SectionDivider>

          <div className="row g-2">
            <div className="col-md-5">
              <Form.Item
                label="Patient Name"
                name="patientName"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <Input placeholder="Full name" style={{ borderRadius: 8 }} />
              </Form.Item>
            </div>

            <div className="col-md-2">
              <Form.Item
                label="Age"
                name="age"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <InputNumber
                  placeholder="Age"
                  min={1} max={120}
                  style={{ borderRadius: 8, width: "100%" }}
                />
              </Form.Item>
            </div>

            <div className="col-md-3">
              <Form.Item
                label="Phone"
                name="phone"
                style={{ marginBottom: 10 }}
              >
                <Input placeholder="+91 98xxxxxxxx" style={{ borderRadius: 8 }} />
              </Form.Item>
            </div>

            <div className="col-md-4">
              <Form.Item
                label="Email"
                name="email"
                rules={[{ type: "email", message: "Invalid email" }]}
                style={{ marginBottom: 10 }}
              >
                <Input placeholder="patient@email.com" style={{ borderRadius: 8 }} />
              </Form.Item>
            </div>
          </div>

          {/* ── Appointment Details ─────────────────────────────────────── */}
          <SectionDivider>
            <MedicineBoxOutlined /> Appointment Details
          </SectionDivider>

          <div className="row g-2">
            <div className="col-md-4">
              <Form.Item
                label="Doctor"
                name="doctor"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <Select placeholder="Select doctor">
                  {DOCTORS.map((d) => <Option key={d} value={d}>{d}</Option>)}
                </Select>
              </Form.Item>
            </div>

            <div className="col-md-4">
              <Form.Item
                label="Department"
                name="department"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <Select placeholder="Department" showSearch>
                  {DEPT_LIST.map((d) => <Option key={d} value={d}>{d}</Option>)}
                </Select>
              </Form.Item>
            </div>

            <div className="col-md-4">
              <Form.Item
                label="Visit Type"
                name="visitType"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <Select placeholder="Visit type">
                  {VISIT_TYPE.map((v) => <Option key={v} value={v}>{v}</Option>)}
                </Select>
              </Form.Item>
            </div>

            <div className="col-md-3">
              <Form.Item
                label="Date"
                name="appointmentDate"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <DatePicker style={{ borderRadius: 8, width: "100%" }} />
              </Form.Item>
            </div>

            <div className="col-md-3">
              <Form.Item
                label="Time"
                name="appointmentTime"
                rules={[{ required: true, message: "Required" }]}
                style={{ marginBottom: 10 }}
              >
                <TimePicker
                  format="HH:mm"
                  minuteStep={15}
                  style={{ borderRadius: 8, width: "100%" }}
                />
              </Form.Item>
            </div>

            <div className="col-md-6">
              <Form.Item
                label="Notes"
                name="notes"
                style={{ marginBottom: 10 }}
              >
                <Input placeholder="Symptoms or notes…" style={{ borderRadius: 8 }} />
              </Form.Item>
            </div>
          </div>

          {/* ── Submit ──────────────────────────────────────────────────── */}
          <Form.Item style={{ marginBottom: 0, marginTop: 4 }}>
            <Button
              type="primary"
              htmlType="submit"
              icon={<CalendarOutlined />}
              block
              style={{
                borderRadius: 10,
                height: 42,
                fontWeight: 800,
                fontSize: 14,
                background: isOnline
                  ? "linear-gradient(135deg,#3b82f6,#6366f1)"
                  : "linear-gradient(135deg,#f59e0b,#d97706)",
                border: "none",
              }}
            >
              {isOnline ? "Confirm Appointment" : "Save to Offline Queue"}
            </Button>
          </Form.Item>
        </Form>
      </FormBody>

      {/* ── Booked Appointments Table ─────────────────────────────────────── */}
      <AppointmentsPanel>
        <PanelTitle>
          <CheckCircleOutlined style={{ color: "#3b82f6" }} />
          Booked Appointments
          <Tag color="blue" style={{ borderRadius: 20, fontWeight: 700 }}>
            {appointmentList.length} total
          </Tag>
          <Tag color="green" style={{ borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
            localStorage ✓
          </Tag>
        </PanelTitle>

        {appointmentList.length === 0 ? (
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description="No appointments booked yet"
            style={{ padding: "16px 0" }}
          />
        ) : (
          <Table
            dataSource={appointmentList}
            columns={columns}
            rowKey="id"
            size="small"
            pagination={{ pageSize: 5, size: "small", showSizeChanger: false }}
            scroll={{ x: 640 }}
            style={{ borderRadius: 10, overflow: "hidden" }}
          />
        )}
      </AppointmentsPanel>

    </FormCard>
  );
};

export default AppointmentForm;