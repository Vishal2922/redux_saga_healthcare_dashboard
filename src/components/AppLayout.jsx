import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Tag, Badge, Tooltip } from "antd";
import {
  TeamOutlined, CalendarOutlined,
  WifiOutlined, DisconnectOutlined,
} from "@ant-design/icons";
import PatientList from "./PatientList";
import AppointmentForm from "./AppointmentForm";
import PatientDetails from "./PatientDetails";
import {
  AppShell, Sidebar, LogoBlock, LogoIcon, LogoName, LogoTagline,
  NavArea, NavBtn,
  MainArea, Topbar, PageTitleText, UserChip, UserAvatar,
  UserName, UserRole, ContentArea, SplitLayout,
  ListCol, DetailsCol, OfflineAlert,
} from "./AppLayout.styles";

const NAV_ITEMS = [
  { id: "list", label: "Patient List", icon: <TeamOutlined /> },
  { id: "appt", label: "Book Appointment", icon: <CalendarOutlined /> },
];

const PAGE_META = {
  list: { title: "Patient Registry" },
  appt: { title: "Book Appointment" },
};

const AppLayout = () => {
  const [activeTab, setActiveTab] = useState("list");
  const [networkOnline, setNetworkOnline] = useState(navigator.onLine);

  // ← changed: s.appointment → s.bookings
  const totalAppts = useSelector((s) => s.bookings.appointmentList?.length ?? 0);
  const offlineQueueLen = useSelector((s) => s.bookings.offlineQueue?.length ?? 0);

  useEffect(() => {
    const on = () => setNetworkOnline(true);
    const off = () => setNetworkOnline(false);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  return (
    <AppShell>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        * { box-sizing: border-box; }
        body { margin: 0; }
        .ant-table-row:hover > td { background: #f0f7ff !important; }
      `}</style>

      {/* Offline ribbon */}
      {!networkOnline && (
        <OfflineAlert>
          <DisconnectOutlined style={{ marginRight: 6 }} />
          You are offline — appointments will be queued and auto-synced on reconnect
          {offlineQueueLen > 0 && ` · ${offlineQueueLen} queued`}
        </OfflineAlert>
      )}

      {/* Sidebar */}
      <Sidebar style={{ marginTop: !networkOnline ? 36 : 0 }}>
        <LogoBlock>
          <LogoIcon>🏥</LogoIcon>
          <div>
            <LogoName>MediCore</LogoName>
            <LogoTagline>Hospital Dashboard</LogoTagline>
          </div>
        </LogoBlock>

        <NavArea>
          {NAV_ITEMS.map((item) => (
            <NavBtn
              key={item.id}
              $active={activeTab === item.id}
              onClick={() => setActiveTab(item.id)}
            >
              {item.icon}
              {item.label}
              {item.id === "appt" && totalAppts > 0 && (
                <Badge
                  count={totalAppts}
                  size="small"
                  style={{ marginLeft: "auto", background: "#3b82f6" }}
                />
              )}
            </NavBtn>
          ))}
        </NavArea>

      </Sidebar>

      {/* Main */}
      <MainArea>
        <Topbar>
          <div>
            <PageTitleText>{PAGE_META[activeTab].title}</PageTitleText>
          </div>
          <UserChip>
            <Tooltip title={networkOnline ? "Network: Online" : "Network: Offline"}>
              <Tag
                icon={networkOnline ? <WifiOutlined /> : <DisconnectOutlined />}
                color={networkOnline ? "success" : "warning"}
                style={{ borderRadius: 20, fontWeight: 600, cursor: "pointer" }}
              >
                {networkOnline ? "Online" : "Offline"}
              </Tag>
            </Tooltip>
            <UserAvatar>DS</UserAvatar>
            <div>
              <UserName>Dr. Sarah</UserName>
              <UserRole>Senior Physician</UserRole>
            </div>
          </UserChip>
        </Topbar>

        <ContentArea>
          {activeTab === "list" ? (
            <SplitLayout>
              <ListCol><PatientList /></ListCol>
              <DetailsCol><PatientDetails /></DetailsCol>
            </SplitLayout>
          ) : (
            <AppointmentForm />
          )}
        </ContentArea>
      </MainArea>
    </AppShell>
  );
};

export default AppLayout;