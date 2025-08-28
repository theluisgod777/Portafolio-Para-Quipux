import styled from "styled-components"
import Container from "./Container"

const Foot = styled.footer`
  background: ${({ theme }) => theme.colors.surfaceDark};
  color: ${({ theme }) => theme.colors.textInverse};
  padding: ${({ theme }) => theme.spacing["2xl"]} 0;
  border-top: 3px solid ${({ theme }) => theme.colors.borderLight};
  border-radius: ${({ theme }) => theme.borderRadius.xl} ${({ theme }) => theme.borderRadius.xl} 0 0;
  margin-top: 2rem;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 6px;
    left: 0;
    right: 0;
    height: 1px;
    background: rgba(255, 255, 255, 0.3);
  }

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(circle at 2px 2px, rgba(255,255,255,0.05) 1px, transparent 0);
    background-size: 24px 24px;
    pointer-events: none;
    border-radius: inherit;
  }
`

const Links = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.xl};
  margin-bottom: ${({ theme }) => theme.spacing.xl};
  justify-content: center;
  flex-wrap: wrap;

  span {
    cursor: pointer;
    color: ${({ theme }) => theme.colors.textInverse};
    font-weight: ${({ theme }) => theme.fontWeight.medium};
    padding: ${({ theme }) => theme.spacing.sm} ${({ theme }) => theme.spacing.md};
    border: 2px solid transparent;
    border-radius: ${({ theme }) => theme.borderRadius.md};
    transition: all ${({ theme }) => theme.transitions.normal};
    position: relative;

    &:hover {
      border-color: ${({ theme }) => theme.colors.borderLight};
      background: rgba(255, 255, 255, 0.1);
      box-shadow: ${({ theme }) => theme.shadows.lightOnDark};
    }
  }
`

const Social = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.lg};
  justify-content: center;

  span {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 50px;
    height: 50px;
    border: 2px solid ${({ theme }) => theme.colors.borderLight};
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    transition: all ${({ theme }) => theme.transitions.normal};
    position: relative;
    font-size: 1.4rem;
    color: ${({ theme }) => theme.colors.textInverse};

    &::before {
      content: '';
      position: absolute;
      top: 3px;
      left: 3px;
      right: 3px;
      bottom: 3px;
      border: 1px solid rgba(255, 255, 255, 0.3);
      border-radius: 50%;
      pointer-events: none;
    }

    &:hover {
      transform: scale(1.15) rotate(5deg);
      border-color: ${({ theme }) => theme.colors.textInverse};
      background: rgba(255, 255, 255, 0.2);
      box-shadow: ${({ theme }) => theme.shadows.lightOnDark};
    }
  }
`

const Footer = () => {
  return (
    <Foot>
      <Container>
        <Links>
          <span onClick={() => document.getElementById("sobre-mi").scrollIntoView({ behavior: "smooth" })}>
            Sobre mi
          </span>
          <span onClick={() => document.getElementById("contacto").scrollIntoView({ behavior: "smooth" })}>
            Contáctame
          </span>
          <span onClick={() => document.getElementById("proyectos").scrollIntoView({ behavior: "smooth" })}>
            Proyectos
          </span>
        </Links>
        <Social>
          <span>🂺</span>
          <span>ッ</span>
          <span>🂭</span>
        </Social>
      </Container>
    </Foot>
  )
}

export default Footer