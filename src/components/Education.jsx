import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const Item = styled.div`
  margin-bottom: 2rem;
  /* Enhanced with contrasting border and elegant styling */
  padding: ${({ theme }) => theme.spacing.xl};
  border: 2px solid ${({ theme }) => theme.colors.borderDark};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme }) => theme.colors.surface};
  position: relative;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  /* Double border effect for elegant contrast */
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
    transform: translateY(-3px);
    box-shadow: ${({ theme }) => theme.shadows.lg}, ${({ theme }) => theme.shadows.darkOnLight};
    border-color: ${({ theme }) => theme.colors.text};
  }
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

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`

const Education = () => {
  return (
    <Section $border={true}>
      <Container>
        <h2 style={{ textAlign: "center" }}>EDUCACIÓN</h2>

        <Item>
          <Row>
            <div>
              <h3>Educación Secundaria</h3>
              <Badge>En Curso</Badge>
            </div>
          </Row>
          <p>Formación académica básica completada con excelencia.</p>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Reparación de Hardware de Computadoras</h3>
              <Badge>Certificado</Badge>
            </div>
          </Row>
          <p>Especialización en diagnóstico, mantenimiento y reparación de componentes de hardware.</p>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Experto en FL Studio y Vocaloid</h3>
              <Badge>Principiante</Badge>
            </div>
          </Row>
          <p>Dominio intermedio en producción musical digital y síntesis vocal.</p>
        </Item>
      </Container>
    </Section>
  )
}

export default Education
