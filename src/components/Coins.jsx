import React, { useEffect, useState } from "react";
import axios from "axios";
import { server } from "../index";
import {
  Button,
  Container,
  HStack,
  Input,
  InputGroup,
  InputLeftElement,
  Box,
  Text,
} from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";
import Loader from "./Loader";
import ErrorComponent from "./ErrorComponent";
import CoinCard from "./CoinCard";

const Coins = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [page, setPage] = useState(1);
  const [currency, setCurrency] = useState("inr");
  const [search, setSearch] = useState("");

  const currencySymbol =
    currency === "inr" ? "₹" : currency === "eur" ? "€" : "$";

  const changePage = (page) => {
    setPage(page);
    setLoading(true);
  };

  const btns = new Array(132).fill(1);

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const { data } = await axios.get(
          `${server}/coins/markets?vs_currency=${currency}&page=${page}`
        );
        setCoins(data);
        setLoading(false);
      } catch (error) {
        setError(true);
        setLoading(false);
      }
    };
    fetchCoins();
  }, [currency, page]);

  if (error) return <ErrorComponent message={"Error While Fetching Coins"} />;

  const currencies = [
    { label: "INR", value: "inr", symbol: "₹" },
    { label: "USD", value: "usd", symbol: "$" },
    { label: "EUR", value: "eur", symbol: "€" },
  ];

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
          {/* Currency Selector */}
          <Box px={"8"} pt={"6"} pb={"2"}>
            <Text
              fontSize={"xs"}
              fontWeight={"700"}
              letterSpacing={"widest"}
              textTransform={"uppercase"}
              color={"gray.400"}
              mb={"3"}
            >
              Select Currency
            </Text>
            <HStack spacing={"3"}>
              {currencies.map(({ label, value, symbol }) => {
                const isActive = currency === value;
                return (
                  <Box
                    key={value}
                    onClick={() => setCurrency(value)}
                    cursor={"pointer"}
                    px={"6"}
                    py={"3"}
                    borderRadius={"xl"}
                    border={"2px solid"}
                    borderColor={isActive ? "transparent" : "gray.300"}
                    bgGradient={
                      isActive
                        ? "linear(135deg, #00f5a0, #00d9f5)"
                        : "none"
                    }
                    bg={isActive ? undefined : "white"}
                    boxShadow={
                      isActive
                        ? "0 4px 20px rgba(0,245,160,0.4)"
                        : "sm"
                    }
                    transition={"all 0.25s ease"}
                    _hover={{
                      transform: "translateY(-2px)",
                      boxShadow: isActive
                        ? "0 6px 24px rgba(0,245,160,0.5)"
                        : "md",
                      borderColor: isActive ? "transparent" : "gray.400",
                    }}
                  >
                    <HStack spacing={"2"}>
                      <Text
                        fontSize={"lg"}
                        fontWeight={"800"}
                        color={isActive ? "black" : "gray.400"}
                      >
                        {symbol}
                      </Text>
                      <Text
                        fontSize={"sm"}
                        fontWeight={"800"}
                        letterSpacing={"widest"}
                        textTransform={"uppercase"}
                        color={isActive ? "black" : "gray.600"}
                      >
                        {label}
                      </Text>
                    </HStack>
                  </Box>
                );
              })}
            </HStack>
          </Box>

          {/* Search Bar */}
          <Box px={"8"} pb={"6"} pt={"4"}>
            <InputGroup>
              <InputLeftElement pointerEvents="none">
                <SearchIcon color="gray.500" />
              </InputLeftElement>
              <Input
                placeholder="Search coins by name or symbol..."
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

          {/* Coins Grid */}
          <HStack wrap={"wrap"} justifyContent={"space-evenly"}>
            {filteredCoins.length > 0 ? (
              filteredCoins.map((i) => (
                <CoinCard
                  id={i.id}
                  key={i.id}
                  name={i.name}
                  price={i.current_price}
                  img={i.image}
                  symbol={i.symbol}
                  currencySymbol={currencySymbol}
                />
              ))
            ) : (
              <Box color="gray.500" py="20" fontSize="lg">
                No coins found for "{search}"
              </Box>
            )}
          </HStack>

          {/* Pagination — hidden when searching */}
          {!search && (
            <HStack w={"full"} overflowX={"auto"} p={"8"}>
              {btns.map((item, index) => (
                <Button
                  key={index}
                  bgColor={"gray.700"}
                  color={"white"}
                  _hover={{ bgColor: "teal.500" }}
                  onClick={() => changePage(index + 1)}
                >
                  {index + 1}
                </Button>
              ))}
            </HStack>
          )}
        </>
      )}
    </Container>
  );
};

export default Coins;