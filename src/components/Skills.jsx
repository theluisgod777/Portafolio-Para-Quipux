import styled from "styled-components"
import Container from "./Container"
import Section from "./Section"

const SkillsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem;
  margin-top: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const SkillCard = styled.div`
  background: #f8f9fa;
  border: 2px solid #000000ff;
  border-radius: 10px;
  padding: 1.5rem;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`

const SkillTitle = styled.h3`
  color: #000000ff;
  margin-bottom: 1rem;
  text-align: center;
`

const SkillList = styled.ul`
  list-style: none;
  padding: 0;
  
  li {
    margin-bottom: 0.8rem;
    padding-left: 1rem;
    position: relative;
    
    &:before {
      content: "•";
      color: #0a131dff;
      font-weight: bold;
      position: absolute;
      left: 0;
    }
  }
`

const Skills = () => {
  return (
    <Section border={true}>
      <Container>
        <h2 style={{ textAlign: "center" }}>HABILIDADES</h2>

        <SkillsGrid>
          <SkillCard>
            <SkillTitle>Habilidades Técnicas</SkillTitle>
            <SkillList>
              <li>Dominio de lenguajes de programación (Python, C++, JavaScript, ETC)</li>
              <li>Producción musical digital: manejo de DAWs (Ableton, FL Studio, Logic, etc.) y plugins VST</li>
              <li>Conocimientos en audio digital: teoría del sonido, MIDI, síntesis y edición de audio</li>
              <li>
                Integración de hardware y software: uso de controladores MIDI, sintetizadores, interfaces de audio y su
                programación
              </li>
            </SkillList>
          </SkillCard>

          <SkillCard>
            <SkillTitle>Habilidades Blandas</SkillTitle>
            <SkillList>
              <li>Creatividad: capacidad de generar nuevas ideas, ya sea en el código o en la música</li>
              <li>
                Pensamiento crítico y resolución de problemas: analizar y solucionar errores en un programa o en una
                mezcla musical
              </li>
              <li>Gestión del tiempo: organizarse para equilibrar proyectos de programación y producción musical</li>
              <li>
                Trabajo en equipo y comunicación: colaborar con otros músicos o programadores y expresar claramente las
                ideas
              </li>
            </SkillList>
          </SkillCard>
        </SkillsGrid>
      </Container>
    </Section>
  )
}

export default Skills
