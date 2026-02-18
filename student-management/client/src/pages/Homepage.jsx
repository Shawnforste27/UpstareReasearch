import React from "react";
import { Link } from "react-router-dom";
import { Container, Box } from "@mui/material";
import styled from "styled-components";
import Students from "../assets/students.svg";
import { LightPurpleButton } from "../components/buttonStyles";

const Homepage = () => {
    return (
        <StyledContainer maxWidth="lg">
            <FlexWrapper>

                {/* LEFT IMAGE */}
                <ImageSection>
                    <img
                        src={Students}
                        alt="students"
                        style={{ width: "100%", maxHeight: "500px" }}
                    />
                </ImageSection>

                {/* RIGHT CONTENT */}
                <ContentSection>
                    <StyledTitle>
                        Welcome to <br />
                        Student Management <br />
                        System
                    </StyledTitle>

                    <StyledText>
                        Streamline student management, class organization, and add
                        students and faculty. Seamlessly track attendance, assess
                        performance, and provide feedback. Access records, view marks,
                        and communicate effortlessly.
                    </StyledText>

                    <StyledBox>
                        <StyledLink to="/choose">
                            <LightPurpleButton variant="contained" fullWidth>
                                Login
                            </LightPurpleButton>
                        </StyledLink>

                        <StyledTextSmall>
                            Don't have an account?{" "}
                            <Link to="/Adminregister" style={{ color: "#550080" }}>
                                Sign up
                            </Link>
                        </StyledTextSmall>
                    </StyledBox>
                </ContentSection>
            </FlexWrapper>
        </StyledContainer>
    );
};

export default Homepage;

const StyledContainer = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
`;

const FlexWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;
  width: 100%;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

const ImageSection = styled.div`
  flex: 1;
`;

const ContentSection = styled.div`
  flex: 1;
  padding: 20px 10px;
`;

const StyledBox = styled(Box)`
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 20px;
`;

const StyledTitle = styled.h1`
  font-size: 3rem;
  color: #252525;
  font-weight: bold;
  line-height: 1.2;
`;

const StyledText = styled.p`
  margin-top: 20px;
  margin-bottom: 20px;
  font-size: 1rem;
  color: #555;
`;

const StyledTextSmall = styled.p`
  margin-top: 10px;
  font-size: 0.95rem;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;