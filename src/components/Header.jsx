import { HStack, Box, Text } from "@chakra-ui/react";
import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Exchanges", path: "/exchanges" },
    { label: "Coins", path: "/coins" },
  ];

  return (
    <Box
      as="nav"
      position="sticky"
      top="0"
      zIndex="1000"
      bg={scrolled ? "rgba(5,5,15,0.95)" : "rgba(5,5,15,1)"}
      backdropFilter="blur(12px)"
      borderBottom="1px solid"
      borderColor="whiteAlpha.100"
      transition="all 0.3s ease"
      boxShadow={scrolled ? "0 4px 30px rgba(0,0,0,0.5)" : "none"}
    >
      <HStack
        maxW="container.xl"
        mx="auto"
        px={{ base: "4", md: "8" }}
        py="4"
        justifyContent="space-between"
        alignItems="center"
      >
        {/* Logo */}
        <Link to="/">
          <HStack spacing="2" cursor="pointer">
            <Box
              w="8"
              h="8"
              borderRadius="md"
              bgGradient="linear(135deg, #00f5a0, #00d9f5)"
              display="flex"
              alignItems="center"
              justifyContent="center"
              fontWeight="900"
              fontSize="sm"
              color="black"
              letterSpacing="tight"
              boxShadow="0 0 16px rgba(0,245,160,0.4)"
            >
              C
            </Box>
            <Text
              fontWeight="800"
              fontSize="xl"
              bgGradient="linear(to-r, #00f5a0, #00d9f5)"
              bgClip="text"
              letterSpacing="widest"
              textTransform="uppercase"
            >
              Cryptrix
            </Text>
          </HStack>
        </Link>

        {/* Nav Links */}
        <HStack spacing={{ base: "2", md: "1" }}>
          {navLinks.map(({ label, path }) => {
            const isActive = location.pathname === path;
            return (
              <Link to={path} key={path}>
                <Box
                  px={{ base: "3", md: "5" }}
                  py="2"
                  borderRadius="full"
                  fontSize="sm"
                  fontWeight="600"
                  letterSpacing="wider"
                  textTransform="uppercase"
                  color={isActive ? "black" : "whiteAlpha.700"}
                  bg={isActive ? "linear-gradient(135deg, #00f5a0, #00d9f5)" : "transparent"}
                  bgGradient={isActive ? "linear(135deg, #00f5a0, #00d9f5)" : undefined}
                  border="1px solid"
                  borderColor={isActive ? "transparent" : "whiteAlpha.200"}
                  transition="all 0.25s ease"
                  _hover={{
                    color: isActive ? "black" : "white",
                    borderColor: "whiteAlpha.500",
                    bg: isActive ? undefined : "whiteAlpha.100",
                    transform: "translateY(-1px)",
                  }}
                  cursor="pointer"
                >
                  {label}
                </Box>
              </Link>
            );
          })}
        </HStack>
      </HStack>
    </Box>
  );
};

export default Header;