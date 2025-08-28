import styled from "styled-components"

const Section = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: ${({ theme }) => theme.spacing["4xl"]} ${({ theme }) => theme.spacing.xl};
  border-bottom: ${(props) => (props.$border ? `1px solid ${props.theme.colors.border}` : "none")};
  position: relative;
  transition: all ${({ theme }) => theme.transitions.normal};
  
  /* Added subtle background pattern */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image: radial-gradient(circle at 2px 2px, rgba(0,0,0,0.02) 1px, transparent 0);
    background-size: 40px 40px;
    pointer-events: none;
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transitions.slow};
  }
  
  &:hover::before {
    opacity: 1;
  }
  
  /* Enhanced border with gradient effect */
  ${(props) =>
    props.$border &&
    `
    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 60%;
      height: 1px;
      background: linear-gradient(to right, transparent, ${props.theme.colors.borderDark}, transparent);
    }
  `}
  
  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    padding: ${({ theme }) => theme.spacing["3xl"]} ${({ theme }) => theme.spacing.md};
  }
`

export default Section
