import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
`

const ProjectCard = styled.div`
  background: #f8f9fa;
  border: 2px solid #000000ff;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }
`

const ProjectImage = styled.div`
  width: 100%;
  height: 200px;
  background: #e9ecef;
  border-radius: 8px;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #6c757d;
`

const ProjectTitle = styled.h3`
  color: #000000ff;
  margin-bottom: 1rem;
`

const ProjectDescription = styled.p`
  color: #000000ff;
  line-height: 1.6;
`

const Projects = () => {
  return (
    <Section id="proyectos" border={true}>   {/* 👈 Aquí el id */}
      <Container>
        <h2 style={{ textAlign: "center" }}>PROYECTOS</h2>

        <ProjectsGrid>
          <ProjectCard>
            <ProjectImage>ദ്ദി ᗜˬᗜ✧</ProjectImage>
            <ProjectTitle>Impresora CNC Arduino</ProjectTitle>
            <ProjectDescription>
              Proyecto de construcción de una impresora CNC controlada por Arduino. Incluye programación del
              microcontrolador, diseño de circuitos y integración de motores paso a paso para control de precisión, 
              Drivers driver a4988 para un mejor funcionamiento de la misma.
            </ProjectDescription>
          </ProjectCard>

          <ProjectCard>
            <ProjectImage>ㅤ ׅ 𝄂𝄚𝅦𝄚𝄞𝅄ㅤ</ProjectImage>
            <ProjectTitle>Canción con Vocaloid y Sintetizadores</ProjectTitle>
            <ProjectDescription>
              Composición musical original utilizando sintetizadores virtuales y 
              software Vocaloid para la creación de voces digitales. El proyecto 
              incluye la programación de melodías electrónicas, mezcla en DAW 
              (Digital Audio Workstation), producción de arreglos y efectos de 
              sonido. Se experimenta con estilos J-Pop y EDM, creando una pieza 
              musical con atmósfera futurista y vocales sintéticas expresivas.
            </ProjectDescription>
          </ProjectCard>
        </ProjectsGrid>
      </Container>
    </Section>
  )
}

export default Projects
