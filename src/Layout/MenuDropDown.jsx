import {
  Icon,
  Box,
  Flex,
  Text,
  HStack,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  List,
  ListItem,
  Badge,
  useColorModeValue
} from '@chakra-ui/react';
import { useLocation } from 'react-router';
import { FiChevronRight } from 'react-icons/fi';

const MenuDropDown = ({adminNavigation, roles, userType}) => {

  const router = useLocation();
  const userNavigationList = roles?.map((role) => {
    const items = adminNavigation?.filter((e) => e.role.includes(role));
    const returnedList = items?.length > 0 && items[0];
    return returnedList;
  }).filter(Boolean)
  .sort((a, b) => {
    if (a.role === userType) return -1;
    if (b.role === userType) return 1;
    return 0;
  });

  // Visual theme settings
  const menuBg = useColorModeValue('green.700', 'green.800');
  const activeMenuBg = useColorModeValue('green.600', 'green.500');
  const activeMenuColor = useColorModeValue('white', 'white');
  const menuColor = useColorModeValue('gray.700', 'gray.200');
  const menuHoverBg = useColorModeValue('green.50', 'green.800');
  const menuHoverColor = useColorModeValue('green.700', 'green.300');
  const submenuActiveBg = useColorModeValue('green.50', 'green.900');
  const submenuActiveColor = useColorModeValue('green.700', 'green.300');
  const submenuBorderColor = useColorModeValue('green.200', 'green.700');
  const submenuHoverBg = useColorModeValue('green.100', 'green.800');
  const submenuHoverColor = useColorModeValue('green.800', 'white');
  const menuIconColor = useColorModeValue('green.600', 'green.300');
  const accordionBorderColor = useColorModeValue('gray.200', 'gray.700');

  const defaultIndex = userNavigationList?.findIndex(item => item.role === userType) || 0;

  return (
    <Box w="100%">
      <Accordion allowMultiple defaultIndex={[defaultIndex]} width="100%">
        {userNavigationList?.map((item, index) => {
          const isActive = router.pathname.startsWith(item.href);
          return (
            <AccordionItem 
              key={`${item.name}-${index}`}
              border="0"
              mb={2}
            >
              <AccordionButton
                bg={userType === item.role ? menuBg : 'transparent'}
                color={userType === item.role ? activeMenuColor : menuColor}
                px={3}
                py={2.5}
                borderRadius="md"
                _hover={{ 
                  bg: userType === item.role ? activeMenuBg : menuHoverBg,
                  color: userType === item.role ? activeMenuColor : menuHoverColor
                }}
                _expanded={{ 
                  bg: userType === item.role ? menuBg : menuHoverBg,
                  color: userType === item.role ? activeMenuColor : menuHoverColor
                }}
                transition="all 0.2s"
              >
                <HStack flex="1" spacing={3} align="center">
                  <Icon 
                    as={item.icon} 
                    boxSize={5} 
                    color={userType === item.role ? activeMenuColor : menuIconColor}
                  />
                  <Text fontWeight="medium">{item.name}</Text>
                  
                  {/* Optional indicator badge */}
                  {item.badgeCount && (
                    <Badge 
                      ml="auto" 
                      colorScheme="green" 
                      borderRadius="full" 
                      px={2}
                    >
                      {item.badgeCount}
                    </Badge>
                  )}
                </HStack>
                <AccordionIcon color={userType === item.role ? activeMenuColor : menuColor} />
              </AccordionButton>
              
              <AccordionPanel pb={0} px={0}>
                <List spacing={1} ml={4} pl={3} borderLeftWidth="1px" borderColor={submenuBorderColor}>
                  {item.menu?.map((subItem) => {
                    const isSubActive = router.pathname === subItem.href;
                    return (
                      <ListItem key={subItem.name}>
                        <Flex
                          as="a"
                          href={subItem.href}
                          align="center"
                          px={3}
                          py={2}
                          borderRadius="md"
                          fontSize="sm"
                          fontWeight={isSubActive ? "medium" : "normal"}
                          color={isSubActive ? submenuActiveColor : menuColor}
                          bg={isSubActive ? submenuActiveBg : 'transparent'}
                          _hover={{
                            bg: submenuHoverBg,
                            color: submenuHoverColor,
                            textDecoration: "none"
                          }}
                          transition="all 0.2s"
                        >
                          <Icon 
                            as={FiChevronRight} 
                            boxSize={3.5} 
                            mr={2} 
                            opacity={isSubActive ? 1 : 0.7}
                          />
                          <Text>{subItem.name}</Text>
                        </Flex>
                      </ListItem>
                    );
                  })}
                </List>
              </AccordionPanel>
            </AccordionItem>
          );
        })}
      </Accordion>
    </Box>
  )
}

export default MenuDropDown