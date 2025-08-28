import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const HobbiesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  margin-top: 2rem;
`


const HobbyCard = styled.div`
  background: ${(props) => (props.$variant === "dark" ? props.theme.colors.surfaceDark : props.theme.colors.surface)};
  color: ${(props) => (props.$variant === "dark" ? props.theme.colors.textInverse : props.theme.colors.text)};
  border: 3px solid ${(props) => (props.$variant === "dark" ? props.theme.colors.borderLight : props.theme.colors.borderDark)};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  position: relative;
  transition: all ${({ theme }) => theme.transitions.normal};
  overflow: hidden;
  
  /* Double border effect */
  &::before {
    content: '';
    position: absolute;
    top: 6px;
    left: 6px;
    right: 6px;
    bottom: 6px;
    border: 1px solid ${(props) => (props.$variant === "dark" ? "rgba(255, 255, 255, 0.3)" : "rgba(0, 0, 0, 0.2)")};
    border-radius: ${({ theme }) => theme.borderRadius.lg};
    pointer-events: none;
  }
  
  &:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: ${(props) =>
      props.$variant === "dark"
        ? props.theme.shadows.lightOnDark + ", " + props.theme.shadows.xl
        : props.theme.shadows.darkOnLight + ", " + props.theme.shadows.xl};
    border-width: 4px;
  }
`

const HobbyIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  /* Enhanced icon with contrasting circular background */
  width: 80px;
  height: 80px;
  margin: 0 auto ${({ theme }) => theme.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid ${(props) => (props.$variant === "dark" ? props.theme.colors.borderLight : props.theme.colors.borderDark)};
  border-radius: 50%;
  background: ${(props) => (props.$variant === "dark" ? "rgba(255, 255, 255, 0.1)" : "rgba(0, 0, 0, 0.05)")};
  transition: all ${({ theme }) => theme.transitions.normal};
  
  &:hover {
    transform: rotate(10deg) scale(1.1);
  }
`

const HobbyTitle = styled.h3`
  /* Enhanced title styling with better contrast */
  color: ${(props) => (props.$variant === "dark" ? props.theme.colors.textInverse : props.theme.colors.text)};
  margin-bottom: 0.5rem;
  font-weight: ${({ theme }) => theme.fontWeight.semibold};
`

const Hobbies = () => {
  return (
    <Section $border={true}>
      <Container>
        <h2 style={{ textAlign: "center" }}>HOBBIES</h2>

        <HobbiesGrid>
          <HobbyCard $variant="light">
            <HobbyIcon $variant="light">㊝</HobbyIcon>
            <HobbyTitle $variant="light">Ver series de anime</HobbyTitle>
          </HobbyCard>

          <HobbyCard $variant="dark">
            <HobbyIcon $variant="dark">☕︎</HobbyIcon>
            <HobbyTitle $variant="dark">Leer manga</HobbyTitle>
          </HobbyCard>

          <HobbyCard $variant="light">
            <HobbyIcon $variant="light">♫</HobbyIcon>
            <HobbyTitle $variant="light">Escuchar música</HobbyTitle>
          </HobbyCard>

          <HobbyCard $variant="dark">
            <HobbyIcon $variant="dark">⚛</HobbyIcon>
            <HobbyTitle $variant="dark">Hacer experimentos</HobbyTitle>
          </HobbyCard>

          <HobbyCard $variant="light">
            <HobbyIcon $variant="light">🕮</HobbyIcon>
            <HobbyTitle $variant="light">Aprender cosas nuevas cada día</HobbyTitle>
          </HobbyCard>

          <HobbyCard $variant="dark">
            <HobbyIcon $variant="dark">🖌</HobbyIcon>
            <HobbyTitle $variant="dark">Dibujar</HobbyTitle>
          </HobbyCard>
        </HobbiesGrid>
      </Container>
    </Section>
  )
}

export default Hobbies
