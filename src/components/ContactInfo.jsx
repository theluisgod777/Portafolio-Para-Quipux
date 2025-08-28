import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ContactGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`

const ContactCard = styled.div`
  background: ${(props) => (props.$variant === "dark" ? props.theme.colors.surfaceDark : props.theme.colors.surface)};
  color: ${(props) => (props.$variant === "dark" ? props.theme.colors.textInverse : props.theme.colors.text)};
  border: 3px solid ${(props) => (props.$variant === "dark" ? props.theme.colors.borderLight : props.theme.colors.borderDark)};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  text-align: center;
  position: relative;
  transition: all ${({ theme }) => theme.transitions.normal};
  overflow: hidden;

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

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: ${(props) =>
      props.$variant === "dark"
        ? "linear-gradient(45deg, transparent 49%, rgba(255,255,255,0.05) 50%, transparent 51%)"
        : "linear-gradient(45deg, transparent 49%, rgba(0,0,0,0.03) 50%, transparent 51%)"};
    background-size: 30px 30px;
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transitions.normal};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-8px) scale(1.03);
    box-shadow: ${(props) =>
      props.$variant === "dark"
        ? props.theme.shadows.lightOnDark + ", " + props.theme.shadows.xl
        : props.theme.shadows.darkOnLight + ", " + props.theme.shadows.xl};
    border-width: 4px;

    &::after {
      opacity: 1;
    }
  }
`

const ContactIcon = styled.div`
  font-size: 3rem;
  margin-bottom: ${({ theme }) => theme.spacing.lg};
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
    box-shadow: ${(props) =>
      props.$variant === "dark" ? props.theme.shadows.lightOnDark : props.theme.shadows.darkOnLight};
  }
`

const ContactInfo = () => {
  return (
    <Section id="contacto" $border={true}>   {/* 👈 Aquí agregamos el id */}
      <Container>
        <h2 style={{ textAlign: "center" }}>INFORMACIÓN DE CONTACTO</h2>

        <ContactGrid>
          <ContactCard $variant="light">
            <ContactIcon $variant="light">✉</ContactIcon>
            <h3>Email</h3>
            <p>luis@ejemplo.com</p>
          </ContactCard>

          <ContactCard $variant="light">
            <ContactIcon $variant="light">☏</ContactIcon>
            <h3>Teléfono</h3>
            <p>+57 123456789</p>
          </ContactCard>

          <ContactCard 
            $variant="light" 
            onClick={() => window.location.href = "https://www.youtube.com/watch?v=vfkn9FvjH90&list=RDvfkn9FvjH90&start_radio=1&rv=WP9zpg0-9hM"}
            style={{ cursor: "pointer" }}
          >
            <ContactIcon $variant="light">▶</ContactIcon>
            <h3>Youtube</h3>
            <p>www.youtube.com</p>
          </ContactCard>

          <ContactCard 
            $variant="light" 
            onClick={() => window.open("https://github.com/theluisgod777", "_blank")}
            style={{ cursor: "pointer" }}
          >
            <ContactIcon $variant="light">🔗</ContactIcon>
            <h3>GitHub</h3>
            <p>github.com</p>
          </ContactCard>
        </ContactGrid>
      </Container>
    </Section>
  )
}

export default ContactInfo
