import React, { useEffect, useState } from "react";
import axios from "axios";
import { server } from "../index";
import {
  Container,
  Heading,
  HStack,
  Image,
  Text,
  VStack,
  Box,
  Input,
  InputGroup,
  InputLeftElement,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import Loader from "./Loader";
import ErrorComponent from "./ErrorComponent";

const Exchanges = () => {
  const [exchanges, setExchanges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchExchanges = async () => {
      try {
        const { data } = await axios.get(`${server}/exchanges`);
        setExchanges(data);
        setLoading(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };
    fetchExchanges();
  }, []);

  // Filter exchanges based on search
  const filteredExchanges = exchanges.filter((exchange) =>
    exchange.name.toLowerCase().includes(search.toLowerCase())
  );

  if (error)
    return <ErrorComponent message={"Error While Fetching Exchanges"} />;

  return (
    <Container
      maxW={"container.xl"}
      minH={"100vh"}
      bg={"gray.100"}
      py={"6"}
      borderRadius={"md"}
    >
      {loading ? (
        <Loader />
      ) : (
        <>
          {/* Search Bar */}
          <Box px={"8"} py={"6"}>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.500" />
              </InputLeftElement>
              <Input
                placeholder="Search exchanges by name..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                bg="white"
                border="1px solid"
                borderColor="gray.300"
                color="black"
                borderRadius="full"
                _placeholder={{ color: "gray.400" }}
                _focus={{
                  borderColor: "#00f5a0",
                  boxShadow: "0 0 0 2px #00f5a0",
                  bg: "white",
                }}
                _hover={{
                  borderColor: "gray.400",
                }}
              />
            </InputGroup>
          </Box>

          {/* Exchanges Grid */}
          <HStack wrap={"wrap"} justifyContent={"space-evenly"}>
            {filteredExchanges.length > 0 ? (
              filteredExchanges.map((i) => (
                <ExchangeCard
                  key={i.id}
                  name={i.name}
                  img={i.image}
                  rank={i.trust_score_rank}
                  url={i.url}
                />
              ))
            ) : (
              <Box color="gray.500" py="20" fontSize="lg">
                No exchanges found for "{search}"
              </Box>
            )}
          </HStack>
        </>
      )}
    </Container>
  );
};

const ExchangeCard = ({ name, img, rank, url }) => (
  <a href={url} target={"_blank"} rel="noopener noreferrer">
    <VStack
      w={"52"}
      shadow={"lg"}
      p={"8"}
      borderRadius={"lg"}
      transition={"all 0.3s"}
      m={"4"}
      bg={"white"}
      _hover={{
        transform: "scale(1.1)",
        shadow: "xl",
        bg: "gray.50",
      }}
    >
      <Image
        src={img}
        w={"10"}
        h={"10"}
        objectFit={"contain"}
        alt={"Exchange"}
      />
      <Heading size={"md"} noOfLines={1} color={"gray.700"}>
        {rank}
      </Heading>
      <Text noOfLines={1} color={"gray.600"}>
        {name}
      </Text>
    </VStack>
  </a>
);

export default Exchanges;