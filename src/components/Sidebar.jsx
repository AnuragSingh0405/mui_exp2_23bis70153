import styled from "styled-components";

const SidebarWrapper = styled.div`
  width: 240px;
  background: #1e1e2f;
  color: #ffffff;
  height: 100vh;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const Title = styled.h3`
  margin-bottom: 10px;
  font-size: 20px;
  letter-spacing: 1px;
`;

const MenuItem = styled.div`
  padding: 10px 12px;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background: #2d2d44;
    transform: translateX(4px);
  }
`;

export default function Sidebar() {
  return (
    <SidebarWrapper>
      <Title>Menu</Title>

      <MenuItem>Home</MenuItem>
      <MenuItem>Analytics</MenuItem>
      <MenuItem>Settings</MenuItem>
    </SidebarWrapper>
  );
}
