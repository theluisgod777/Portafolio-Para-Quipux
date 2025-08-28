import styled from "styled-components"
import Container from "./Container"

const Nav = styled.nav`
  position: fixed;
  top: 8px;
  left: 8px;
  right: 8px;
  width: calc(100% - 16px);
  background: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  padding: ${({ theme }) => theme.spacing.lg} 0;
  border: 2px solid ${({ theme }) => theme.colors.borderDark};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  box-shadow: 
    0 8px 32px rgba(0, 0, 0, 0.12),
    0 2px 8px rgba(0, 0, 0, 0.08),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${({ theme }) => theme.colors.background};
    opacity: 0.98;
    z-index: -1;
    border-radius: inherit;
  }
`
const NavLogo = styled.img`
  width: 55px;
  height: 55px;
  border-radius: 50%;  
  object-fit: cover;  
  margin-right: 10px;
  border: 2px solid ${({ theme }) => theme.colors.borderDark};
   margin-left: 15px;
  margin-right: 10px;
`


const NavBrand = styled.h2`
  font-family: 'Playfair Display', serif;
  font-size: ${({ theme }) => theme.fontSize["2xl"]};
  font-weight: ${({ theme }) => theme.fontWeight.bold};
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  letter-spacing: -0.02em;
  padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
  border: 2px solid transparent;
  border-radius: ${({ theme }) => theme.borderRadius.md};
  transition: all ${({ theme }) => theme.transitions.normal};
  
  &:hover {
    transform: scale(1.02);
    border-color: ${({ theme }) => theme.colors.borderDark};
    background: rgba(0, 0, 0, 0.02);
    box-shadow: ${({ theme }) => theme.shadows.darkOnLight};
  }
`

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  justify-content: flex-end;
  gap: ${({ theme }) => theme.spacing.xl};
  margin: 0;
  padding: 0;
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    gap: ${({ theme }) => theme.spacing.lg};
  }
`

const NavItem = styled.li`
  a {
    color: ${({ theme }) => theme.colors.text};
    text-decoration: none;
    font-weight: ${({ theme }) => theme.fontWeight.medium};
    font-size: ${({ theme }) => theme.fontSize.base};
    position: relative;
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    border: 2px solid transparent;
    border-radius: ${({ theme }) => theme.borderRadius.sm};
    transition: all ${({ theme }) => theme.transitions.normal};
    
    &::after {
      content: '';
      position: absolute;
      bottom: -2px;
      left: 0;
      width: 100%;
      height: 3px;
      background: ${({ theme }) => theme.colors.text};
      transform: scaleX(0);
      transform-origin: right;
      transition: transform ${({ theme }) => theme.transitions.normal};
      border-radius: 2px;
    }
    
    &:hover {
      color: ${({ theme }) => theme.colors.text};
      border-color: ${({ theme }) => theme.colors.borderDark};
      background: rgba(0, 0, 0, 0.05);
      box-shadow: ${({ theme }) => theme.shadows.insetDark};
      
      &::after {
        transform: scaleX(1);
        transform-origin: left;
      }
    }
    
    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.text};
      box-shadow: ${({ theme }) => theme.shadows.darkOnLight};
    }
  }
`

const Navbar = () => {
  return (
    <Nav>
      <Container>
        <NavContainer>
           <div style={{ display: "flex", alignItems: "center" }}>
           <NavLogo src="/Rudo.jpg" alt="Mi Foto" />   {/* 👈 Aquí irá tu foto */}
          <NavBrand>Portfolio  𝄃𝄂𝄂𝄀𝄁𝄃𝄂𝄂𝄃</NavBrand>
          </div>
          <NavLinks>
            <NavItem>
              <a href="#sobre-mi">Inicio</a>
            </NavItem>
            <NavItem>
              <a href="#proyectos">Proyectos</a>
            </NavItem>
            <NavItem>
              <a href="#contacto">Contacto</a>
            </NavItem>
          </NavLinks>
        </NavContainer>
      </Container>
    </Nav>
  )
}

export default Navbar