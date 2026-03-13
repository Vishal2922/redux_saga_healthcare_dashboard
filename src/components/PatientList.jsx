import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Table, Tag, Button, Pagination, Spin, Alert, Space, Tooltip, Badge, Avatar,
} from "antd";
import {
  ReloadOutlined, EyeOutlined, CheckCircleOutlined,
  DatabaseOutlined, ManOutlined, WomanOutlined, SyncOutlined,
} from "@ant-design/icons";
import { fetchPatients, setCurrentPage } from "../redux/actions/patientsActions";
import { fetchPatientDetails } from "../redux/actions/patientDetailsActions";
import {
  ListCard, CardHeader, TitleGroup, CardTitle, CardSubtitle,
  AvatarCell, PatientNameText, PatientIdText,
  PaginationBar, PageInfoText, LoadingBox, ErrorBox,
} from "./PatientList.styles";

const STATUS_CONFIG = {
  Admitted: { badge: "processing", tag: "blue" },
  Outpatient: { badge: "success", tag: "green" },
  Discharged: { badge: "default", tag: "default" },
  Critical: { badge: "error", tag: "red" },
};

const PatientList = () => {
  const dispatch = useDispatch();
  const {
    list, loading, pageLoading, prefetching, error,
    currentPage, pageSize, fetchedCount, total,
  } = useSelector((s) => s.patients);

  const selectedId = useSelector((s) => s.patientDetails.data?.id);
  const detailsLoading = useSelector((s) => s.patientDetails.loading);

  useEffect(() => { dispatch(fetchPatients()); }, [dispatch]);

  const startIdx = (currentPage - 1) * pageSize;
  const pageData = list.slice(startIdx, startIdx + pageSize);
  const totalPages = Math.ceil(total / pageSize);
  const cachedPages = Math.floor(fetchedCount / pageSize);

  const handlePageChange = (page) => {
    dispatch(setCurrentPage(page));
    // saga handleSetCurrentPage fires → prefetches next batch silently
  };

  const columns = [
    {
      title: "#",
      width: 48,
      render: (_, __, idx) => (
        <span style={{ color: "#94a3b8", fontWeight: 700, fontSize: 12 }}>
          {startIdx + idx + 1}
        </span>
      ),
    },
    {
      title: "Patient",
      dataIndex: "name",
      render: (name, rec) => (
        <AvatarCell>
          <Avatar src={rec.image} size={36}
            style={{ flexShrink: 0, border: "2px solid #e0e7ff" }} />
          <div>
            <PatientNameText>{name}</PatientNameText>
            <PatientIdText>#P{String(rec.id).padStart(4, "0")}</PatientIdText>
          </div>
        </AvatarCell>
      ),
    },
    {
      title: "Age / Gender",
      width: 120,
      render: (_, rec) => (
        <Space size={4}>
          <strong style={{ color: "#334155" }}>{rec.age} yrs</strong>
          <Tag
            icon={rec.gender === "male" ? <ManOutlined /> : <WomanOutlined />}
            color={rec.gender === "male" ? "blue" : "pink"}
            style={{ borderRadius: 20, fontSize: 10, padding: "0 6px" }}
          >
            {rec.gender}
          </Tag>
        </Space>
      ),
    },
    {
      title: "Department",
      dataIndex: "disease",
      render: (d) => (
        <Tag color="orange"
          style={{ borderRadius: 20, fontWeight: 600, fontSize: 11 }}>
          {d}
        </Tag>
      ),
    },
    {
      title: "Doctor",
      dataIndex: "doctor",
      render: (doc) => (
        <span style={{ color: "#6366f1", fontWeight: 600, fontSize: 12 }}>{doc}</span>
      ),
    },
    {
      title: "Blood",
      dataIndex: "bloodGroup",
      width: 72,
      render: (bg) => (
        <Tag color="red"
          style={{ borderRadius: 20, fontWeight: 700, fontSize: 11 }}>{bg}</Tag>
      ),
    },
    {
      title: "Ward",
      dataIndex: "ward",
      width: 80,
      render: (w) => (
        <Tag color="geekblue" style={{ borderRadius: 6 }}>{w}</Tag>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (status) => {
        const cfg = STATUS_CONFIG[status] || STATUS_CONFIG.Outpatient;
        return (
          <Badge status={cfg.badge} text={
            <Tag color={cfg.tag}
              style={{ borderRadius: 20, fontWeight: 600, fontSize: 11, margin: 0 }}>
              {status}
            </Tag>
          } />
        );
      },
    },
    {
      title: "Action",
      width: 88,
      render: (_, rec) => (
        <Tooltip title={
          detailsLoading && selectedId !== rec.id
            ? "Cancels previous request (takeLatest)"
            : "View patient details"
        }>
          <Button
            size="small"
            icon={<EyeOutlined />}
            onClick={(e) => {
              e.stopPropagation();
              dispatch(fetchPatientDetails(rec.id));
            }}
            loading={detailsLoading && selectedId === rec.id}
            type={selectedId === rec.id ? "primary" : "default"}
            style={{
              borderRadius: 8, fontSize: 12, fontWeight: 600,
              background: selectedId === rec.id ? "#3b82f6" : "#eff6ff",
              borderColor: selectedId === rec.id ? "#3b82f6" : "#bfdbfe",
              color: selectedId === rec.id ? "#fff" : "#3b82f6",
            }}
          >
            View
          </Button>
        </Tooltip>
      ),
    },
  ];

  if (loading) {
    return (
      <ListCard>
        <LoadingBox>
          <Spin size="large" />
          <span style={{ color: "#64748b", fontSize: 13, marginTop: 8 }}>
            Fetching first 10 records from API…
          </span>
        </LoadingBox>
      </ListCard>
    );
  }

  if (error) {
    return (
      <ListCard>
        <ErrorBox>
          <Alert type="error" message="Failed to load patients"
            description={error} showIcon
            action={
              <Button danger size="small" onClick={() => dispatch(fetchPatients())}>
                Retry
              </Button>
            }
          />
        </ErrorBox>
      </ListCard>
    );
  }

  return (
    <ListCard>
      {/* Header */}
      <CardHeader>
        <TitleGroup>
          <CardTitle>Patient Registry</CardTitle>
          <CardSubtitle>
            Showing {startIdx + 1}–{Math.min(startIdx + pageSize, fetchedCount)} of {total}
            &nbsp;
            <Tag icon={<DatabaseOutlined />} color="green"
              style={{ borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
              {fetchedCount} in Redux store
            </Tag>
            <Tag icon={<CheckCircleOutlined />} color="blue"
              style={{ borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
              pages 1–{cachedPages} instant
            </Tag>
            {prefetching && (
              <Tag icon={<SyncOutlined spin />} color="cyan"
                style={{ borderRadius: 20, fontSize: 11, fontWeight: 600 }}>
                pre-fetching next page…
              </Tag>
            )}
          </CardSubtitle>
        </TitleGroup>
        <Button icon={<ReloadOutlined />} onClick={() => dispatch(fetchPatients())}
          style={{ borderRadius: 8, fontWeight: 600 }}>
          Refresh
        </Button>
      </CardHeader>

      {/* Table */}
      <Table
        dataSource={pageData}
        columns={columns}
        rowKey="id"
        pagination={false}
        size="middle"
        loading={pageLoading}
        onRow={(rec) => ({
          style: {
            background: rec.id === selectedId ? "#eff6ff" : undefined,
            borderLeft: rec.id === selectedId
              ? "3px solid #3b82f6" : "3px solid transparent",
            transition: "background 0.2s",
            cursor: "pointer",
          },
          onClick: () => dispatch(fetchPatientDetails(rec.id)),
        })}
        style={{ margin: 0 }}
      />

      {/* Pagination */}
      <PaginationBar>
        <PageInfoText>
          Page {currentPage} of {totalPages}
          <Tag color="cyan" style={{ marginLeft: 8, borderRadius: 6, fontSize: 11 }}>
            ✓ instant from Redux store
          </Tag>
        </PageInfoText>

        <Pagination
          current={currentPage}
          total={total}
          pageSize={pageSize}
          onChange={handlePageChange}
          showSizeChanger={false}
          size="small"
          style={{ fontWeight: 600 }}
          itemRender={(page, type, element) => {
            if (type === "page") {
              const isCached = page <= cachedPages;
              return (
                <Tooltip title={isCached
                  ? "✓ cached in Redux store"
                  : "will be ready when you arrive"}>
                  <span style={{
                    color: isCached ? "#22c55e" : "#f59e0b",
                    fontWeight: 700,
                  }}>
                    {page}
                  </span>
                </Tooltip>
              );
            }
            return element;
          }}
        />
      </PaginationBar>
    </ListCard>
  );
};

export default PatientList;
