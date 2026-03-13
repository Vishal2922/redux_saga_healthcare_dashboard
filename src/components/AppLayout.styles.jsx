import styled from "styled-components";

export const AppShell = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f0f4f8;
  font-family: "Segoe UI", system-ui, sans-serif;
`;

export const Sidebar = styled.aside`
  width: 228px;
  background: #0a2540;
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  z-index: 100;
`;

export const LogoBlock = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 22px 20px 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
`;

export const LogoIcon = styled.div`
  font-size: 28px;
  line-height: 1;
`;

export const LogoName = styled.p`
  margin: 0;
  font-size: 17px;
  font-weight: 900;
  color: #ffffff;
  font-family: "Georgia", serif;
  letter-spacing: -0.3px;
`;

export const LogoTagline = styled.p`
  margin: 1px 0 0;
  font-size: 10px;
  color: rgba(255, 255, 255, 0.4);
  text-transform: uppercase;
  letter-spacing: 0.08em;
`;

export const NavArea = styled.nav`
  padding: 16px 10px;
  flex: 1;
`;

export const NavBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 14px;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 13.5px;
  font-weight: ${({ $active }) => ($active ? 700 : 400)};
  background: ${({ $active }) => ($active ? "rgba(59,130,246,0.18)" : "transparent")};
  color: ${({ $active }) => ($active ? "#60a5fa" : "rgba(255,255,255,0.6)")};
  border-left: ${({ $active }) => ($active ? "3px solid #3b82f6" : "3px solid transparent")};
  margin-bottom: 4px;
  transition: all 0.2s;
  text-align: left;

  &:hover {
    background: rgba(255, 255, 255, 0.07);
    color: rgba(255, 255, 255, 0.9);
  }
`;

export const SidebarFooter = styled.div`
  padding: 14px 18px 20px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
`;

export const TechLabel = styled.p`
  margin: 0 0 8px;
  font-size: 9px;
  color: rgba(255, 255, 255, 0.3);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  font-weight: 700;
`;

export const TechPills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
`;

export const TechPill = styled.span`
  background: rgba(99, 102, 241, 0.2);
  color: #a5b4fc;
  border-radius: 6px;
  padding: 3px 9px;
  font-size: 10px;
  font-weight: 700;
`;

export const MainArea = styled.main`
  flex: 1;
  overflow: auto;
`;

export const Topbar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 28px 16px;
  background: #ffffff;
  border-bottom: 1px solid #e2e8f0;
  position: sticky;
  top: 0;
  z-index: 50;
  box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04);
`;

export const PageTitleText = styled.h1`
  margin: 0;
  font-size: 21px;
  font-weight: 800;
  color: #0a2540;
  font-family: "Georgia", serif;
  letter-spacing: -0.4px;
`;

export const PageSubText = styled.p`
  margin: 3px 0 0;
  font-size: 12px;
  color: #64748b;
`;

export const UserChip = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const UserAvatar = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: linear-gradient(135deg, #3b82f6, #6366f1);
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
`;

export const UserName = styled.p`
  margin: 0;
  font-weight: 700;
  font-size: 14px;
  color: #0a2540;
`;

export const UserRole = styled.p`
  margin: 0;
  font-size: 11px;
  color: #94a3b8;
`;

export const FeatureBanner = styled.div`
  display: flex;
  gap: 10px;
  padding: 10px 28px;
  background: #fff;
  border-bottom: 1px solid #f1f5f9;
  flex-wrap: wrap;
`;

export const ContentArea = styled.div`
  padding: 24px 28px;
`;

export const SplitLayout = styled.div`
  display: flex;
  gap: 22px;
  align-items: flex-start;

  @media (max-width: 900px) {
    flex-direction: column;
  }
`;

export const ListCol = styled.div`
  flex: 2;
  min-width: 0;
`;

export const DetailsCol = styled.div`
  flex: 1;
  min-width: 280px;
`;

export const OfflineAlert = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999;
  background: #f59e0b;
  color: #78350f;
  text-align: center;
  padding: 8px 16px;
  font-size: 13px;
  font-weight: 700;
`;