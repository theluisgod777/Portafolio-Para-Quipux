import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const Item = styled.div`
  margin-bottom: 2rem;
  /* Enhanced with contrasting border and background */
  padding: ${({ theme }) => theme.spacing.xl};
  border: 2px solid ${({ theme }) => theme.colors.borderDark};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.surface};
  position: relative;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  /* Double border effect */
  &::before {
    content: '';
    position: absolute;
    top: 4px;
    left: 4px;
    right: 4px;
    bottom: 4px;
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: ${({ theme }) => theme.borderRadius.md};
    pointer-events: none;
  }
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.lg}, ${({ theme }) => theme.shadows.darkOnLight};
    border-color: ${({ theme }) => theme.colors.text};
  }
`

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`

const Badge = styled.span`
  /* Updated to black background with white border for contrast */
  background: ${({ theme }) => theme.colors.surfaceDark};
  color: ${({ theme }) => theme.colors.textInverse};
  border: 2px solid ${({ theme }) => theme.colors.borderLight};
  padding: 0.4rem 1rem;
  border-radius: ${({ theme }) => theme.borderRadius.full};
  font-size: 0.9rem;
  font-weight: ${({ theme }) => theme.fontWeight.medium};
  transition: all ${({ theme }) => theme.transitions.normal};
  position: relative;
  
  /* Inner border for layered effect */
  &::before {
    content: '';
    position: absolute;
    top: 2px;
    left: 2px;
    right: 2px;
    bottom: 2px;
    border: 1px solid rgba(255, 255, 255, 0.3);
    border-radius: ${({ theme }) => theme.borderRadius.full};
    pointer-events: none;
  }
  
  &:hover {
    transform: scale(1.05);
    box-shadow: ${({ theme }) => theme.shadows.lightOnDark};
  }
`

const Experience = () => {
  return (
    <Section>
      <Container>
        <h2 style={{ textAlign: "center" }}>EXPERIENCIA</h2>

        <Item>
          <Row>
            <div>
              <h3>Desarrollador Autodidacta</h3>
              <Badge>Actual</Badge>
            </div>
          </Row>
          <p>
            Desarrollo continuo de habilidades en programación y producción musical a través del aprendizaje autodidacta
            y proyectos personales.
          </p>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Técnico en Hardware</h3>
              <Badge>Freelance</Badge>
            </div>
          </Row>
          <p>Reparación y mantenimiento de equipos de cómputo, diagnóstico de fallas y optimización de sistemas.</p>
        </Item>
      </Container>
    </Section>
  )
}

export default Experience
