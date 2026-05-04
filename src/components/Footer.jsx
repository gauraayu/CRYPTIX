import { Box, HStack, VStack, Text, Divider, Link as ChakraLink } from "@chakra-ui/react";
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      as="footer"
      bg="rgb(5,5,15)"
      color="whiteAlpha.700"
      borderTop="1px solid"
      borderColor="whiteAlpha.100"
      pt="12"
      pb="6"
      px={{ base: "6", md: "16" }}
      position="relative"
      overflow="hidden"
    >
      {/* Background glow effect */}
      <Box
        position="absolute"
        bottom="-60px"
        left="50%"
        transform="translateX(-50%)"
        w="500px"
        h="150px"
        bgGradient="radial(ellipse, rgba(0,245,160,0.08) 0%, transparent 70%)"
        pointerEvents="none"
      />

      <Box maxW="container.xl" mx="auto">
        <HStack
          alignItems="flex-start"
          justifyContent="space-between"
          flexWrap="wrap"
          gap="10"
          mb="10"
        >
          {/* Brand Section */}
          <VStack alignItems="flex-start" spacing="3" maxW="280px">
            <HStack spacing="2">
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
                boxShadow="0 0 16px rgba(0,245,160,0.3)"
              >
                C
              </Box>
              <Text
                fontWeight="800"
                fontSize="lg"
                bgGradient="linear(to-r, #00f5a0, #00d9f5)"
                bgClip="text"
                letterSpacing="widest"
                textTransform="uppercase"
              >
                Cryptrix
              </Text>
            </HStack>
            <Text fontSize="sm" lineHeight="tall" color="whiteAlpha.500">
              Your trusted platform for real-time cryptocurrency data, market
              insights, and exchange information — all in one place.
            </Text>
          </VStack>

          {/* Quick Links */}
          <VStack alignItems="flex-start" spacing="3">
            <Text
              fontSize="xs"
              fontWeight="700"
              letterSpacing="widest"
              textTransform="uppercase"
              color="whiteAlpha.400"
              mb="1"
            >
              Navigate
            </Text>
            {[
              { label: "Home", path: "/" },
              { label: "Coins", path: "/coins" },
              { label: "Exchanges", path: "/exchanges" },
            ].map(({ label, path }) => (
              <Link to={path} key={path}>
                <Text
                  fontSize="sm"
                  color="whiteAlpha.600"
                  _hover={{ color: "#00f5a0" }}
                  transition="color 0.2s"
                  cursor="pointer"
                >
                  {label}
                </Text>
              </Link>
            ))}
          </VStack>

          {/* Developer Info */}
          <VStack alignItems="flex-start" spacing="3">
            <Text
              fontSize="xs"
              fontWeight="700"
              letterSpacing="widest"
              textTransform="uppercase"
              color="whiteAlpha.400"
              mb="1"
            >
              Developer
            </Text>

            <VStack alignItems="flex-start" spacing="1">
              <Text fontSize="sm" color="white" fontWeight="600">
                Aayushi Gaur
              </Text>
              <ChakraLink
                href="mailto:gauraayushi2004@gmail.com"
                fontSize="sm"
                color="whiteAlpha.600"
                _hover={{ color: "#00f5a0", textDecoration: "none" }}
                transition="color 0.2s"
              >
                gauraayushi2004@gmail.com
              </ChakraLink>
            </VStack>

            <VStack alignItems="flex-start" spacing="1" mt="2">
              <Text
                fontSize="xs"
                color="whiteAlpha.400"
                letterSpacing="wide"
                textTransform="uppercase"
                fontWeight="600"
              >
                Data Source
              </Text>
              <ChakraLink
                href="https://www.coingecko.com"
                target="_blank"
                rel="noopener noreferrer"
                fontSize="sm"
                color="whiteAlpha.600"
                _hover={{ color: "#00d9f5", textDecoration: "none" }}
                transition="color 0.2s"
              >
                CoinGecko API
              </ChakraLink>
            </VStack>
          </VStack>
        </HStack>

        <Divider borderColor="whiteAlpha.100" mb="6" />

        {/* Bottom Bar */}
        <HStack justifyContent="space-between" flexWrap="wrap" gap="2">
          <Text fontSize="xs" color="whiteAlpha.300">
            © {currentYear} Cryptrix. Built by{" "}
            <Box as="span" color="whiteAlpha.600" fontWeight="600">
              Aayushi Gaur
            </Box>
          </Text>
          <Text fontSize="xs" color="whiteAlpha.300" letterSpacing="wider">
            Powered by CoinGecko API
          </Text>
        </HStack>
      </Box>
    </Box>
  );
};

export default Footer;