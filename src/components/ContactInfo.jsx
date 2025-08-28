import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ContactGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`

const SocialGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1.5rem;
  justify-items: center;
  align-items: stretch; 
  display: flex;
  @media (max-width: 768px) {
    grid-template-columns: 1fr; /* 
  }
`

const ContactCard = styled.div`
  padding: ${({ theme }) => theme.spacing.lg};
  border: 2px solid ${({ theme }) => theme.colors.borderDark};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  background: ${({ theme }) => theme.colors.surface};
  text-align: center;
  transition: transform ${({ theme }) => theme.transitions.normal};
  cursor: pointer;
  height: 100%; 

  &:hover {
    transform: translateY(-5px);
  }
`

const ContactIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 0.5rem;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.surfaceDark};
  color: ${({ theme }) => theme.colors.textInverse};
  margin: 0 auto 1rem auto;
`

const ContactInfo = () => {
  return (
    <Section id="contacto">
      <Container>
        <h2 style={{ textAlign: "center" }}>CONTACTO</h2>

        <ContactGrid>
          <ContactCard>
            <ContactIcon>✉</ContactIcon>
            <h3>Email</h3>
            <p>tucorreo@gmail.com</p>
          </ContactCard>

          <ContactCard>
            <ContactIcon>✆</ContactIcon>
            <h3>Teléfono</h3>
            <p>+57 3001234567</p>
          </ContactCard>
        </ContactGrid>

        <h2 style={{ textAlign: "center", marginTop: "3rem" }}>REDES SOCIALES</h2>

        <SocialGrid>
          <ContactCard onClick={() => window.open("https://x.com/Luiszan984", "_blank")}>
            <ContactIcon>𝕏</ContactIcon>
            <h3>X</h3>
            <p>ッ♫⋆｡♪ ₊˚♬ﾟ.ッ</p>
          </ContactCard>

          <ContactCard onClick={() => window.open("https://github.com/theluisgod777/Portafolio-Para-Quipux", "_blank")}>
            <ContactIcon>🔗</ContactIcon>
            <h3>GitHub</h3>
            <p>Mi portafolio web</p>
          </ContactCard>

          <ContactCard onClick={() => window.open("https://www.facebook.com/hea.nemuresu", "_blank")}>
            <ContactIcon>ⓕ</ContactIcon>
            <h3>Fasebook</h3>
            <p>hea.nemuresu</p>
          </ContactCard>

          <ContactCard onClick={() => window.open("https://www.instagram.com/luis_causil_19/", "_blank")}>
            <ContactIcon>🅾</ContactIcon>
            <h3>Instagram</h3>
            <p>ルイス・カウシル</p>
          </ContactCard>
        </SocialGrid>
      </Container>
    </Section>
  )
}

export default ContactInfo
