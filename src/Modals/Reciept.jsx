import { Modal, ModalBody, ModalContent, ModalOverlay } from '@chakra-ui/react'
import logo from '../Assets/logo1 1.png';
import { Page, Text, View, Document, StyleSheet, PDFViewer, Image } from '@react-pdf/renderer';
import { number2text } from '../utils';
import { useSelector } from 'react-redux';
import { convertDate } from '../utils/formatdate';

const styles = StyleSheet.create({
    page: {
    //   flexDirection: 'row',
      backgroundColor: 'white',
    //   height: "500px"
    },
    main: {
        margin: 10
    },
    section: {
      marginTop: 10,
      border: "1px solid #B9B9B9",
      margin: 10
    },
    row: {
        display: "flex",
        flexDirection: "row",
        gap: "20px",
        marginBottom: "20px"
    },
    header: {
        paddingBottom: "14px",
        borderBottom: "1px solid gray"
    },
    headerText: {
        fontSize: "13px",
        fontWeight: 500,
        marginBottom: "10px",
        textAlign: "center"
    },
    rowTitle: {
        fontSize: "13px",
        color: "#005E39",
        fontWeight: 100,
        width: "140px",
    },
    rowContent: {
        fontSize: "12px",
        color: "gray",
        fontWeight: 600,
        paddingLeft: "10px",
        paddingBottom: "5px",
    },
    wrapper: {
        flex: 1,
        borderBottom: "1px solid #B9B9B9",
    },
    image: {
        margin: "16px"
    },
    details: {
        marginBottom: "16px",
        marginTop: "16px",
    },
    detailTitle: {
        fontSize: "11px",
        fontWeight: 500,
        textAlign: "center",
        color: "#005E39"
    },
    
    tableHeader: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        borderBottom: "1px solid #B9B9B9"
    },
    headItem: {
        padding: 4,
        flex: 1
    },
    leftDivider: {
        borderRight: "1px solid #B9B9B9"
    },
    tableBody: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between"
    },
    tableGap: {
        paddingTop: 3,
        paddingBottom: 3
    },
    wordWrapper: {
        display: "flex",
        flexDirection: "row",
        // flexWrap: "wrap",
        gap: 1,
        margin: 10,
    },
    wordText: {
        fontSize: "12px",
        padding: "1px 10px",
        fontWeight: 200,
        textDecoration: "underline",
        paddingBottom: "5px",
        textTransform: "capitalize",
        color: "gray",
        lineHeight: 2.3
    },
    signatureText: {
        fontSize: "13px",
        color: "#005E39",
        fontWeight: 100,
    },
    signatureWrapper: {
        padding: 10,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center"
    },
    generatedBy: {
        display: "flex",
        flexDirection: "row",
        marginBottom: 10,
        // justifyContent: "center",
        gap: "5px",
        paddingLeft: 10
    },
    descriptionText: {
        fontSize: "13px",
        color: "gray",
        fontWeight: 100
    },
    userText: {
        fontSize: "10px",
        color: "gray",
        fontWeight: 100
    }
});

const Reciept = ({isOpen, onClose, data}) => {

    const user = useSelector((state) => state.auth.user);
    const text2words = number2text(data?.amount);
    const today = new Date();

  return (
    <Modal size={"5xl"} isCentered isOpen={isOpen} onClose={onClose} closeOnOverlayClick={true}>
        <ModalOverlay />
        <ModalContent>
            <ModalBody p={0}>
                <PDFViewer>
                    <Document>
                        <Page size="A4" style={styles.page} wrap>
                            <View style={styles.image}>
                                <Image 
                                src={logo} 
                                style={{ width: 60, height: 60, zIndex:99, background: "gray", margin: "auto" }}/>
                            </View>
                            <View style={styles.main}>
                                <View style={styles.header}>
                                    <Text style={styles.headerText}>NATIONAL BUSINESS AND TECHNICAL EXAMINATION BOARD (NABTEB)</Text>
                                    <Text style={styles.detailTitle}>CANDIDATE RECEIPT  NO 9118250</Text>
                                </View>
                                <View style={styles.details}>
                                    <Text style={styles.detailTitle}>CANDIDATE DETAILS</Text>
                                </View>
                                <View style={styles.row}>
                                    <Text style={styles.rowTitle}>Name of Candidate</Text>
                                    <View style={styles.wrapper}>
                                        <Text style={styles.rowContent}>{data?.nameOfPayer}</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <Text style={styles.rowTitle}>RRR</Text>
                                    <View style={styles.wrapper}>
                                        <Text style={styles.rowContent}>{data?.rrr}</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <Text style={styles.rowTitle}>Transaction Date</Text>
                                    <View style={styles.wrapper}>
                                        <Text style={styles.rowContent}>{convertDate(data?.transactionDate)}</Text>
                                    </View>
                                </View>
                                <View style={styles.row}>
                                    <Text style={styles.rowTitle}>Description</Text>
                                    <View style={styles.wrapper}>
                                        <Text style={styles.userText}>{data?.revenueSource?.name}</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.section}>
                                <View style={styles.tableHeader}>
                                    <Text style={[styles.detailTitle, styles.leftDivider, styles.headItem]}>Particulars</Text>
                                    <Text style={[styles.detailTitle, styles.leftDivider, {width: "100px", padding: 4} ]}>Code No</Text>
                                    <Text style={[styles.detailTitle, styles.leftDivider, {width: "100px", padding: 4}]}>N</Text>
                                    <Text style={[styles.detailTitle, {width: "100px", padding: 4}]}>K</Text>
                                </View>
                                <View style={styles.tableBody}>
                                    <View style={[styles.leftDivider, styles.headItem, styles.tableGap, { paddingBottom: "20px", paddingTop: "20px"}]}>
                                        <Text style={[styles.rowContent, {textTransform : "capitalise"}]}>{data?.paymentDescription}</Text>
                                    </View>
                                    <View style={[styles.leftDivider, styles.tableGap, {width: "100px", paddingLeft: 4, paddingBottom: "20px", paddingTop: "20px"}]}>
                                        <Text style={styles.rowContent}>{data?.revenueSource?.code}</Text>
                                    </View>
                                    <View style={[styles.leftDivider, styles.tableGap, {width: "100px", paddingLeft: 4, paddingBottom: "20px", paddingTop: "20px"}]}>
                                        <Text style={styles.rowContent}>{data?.netAmount}</Text>
                                    </View>
                                    <View>
                                        <Text style={[styles.rowContent, styles.tableGap, {width: "100px", paddingLeft: 4, paddingBottom: "20px", paddingTop: "20px"}]}>0.00</Text>
                                    </View>
                                </View>
                                <View style={styles.tableBody}>
                                    <View style={[styles.leftDivider, styles.headItem, { paddingBottom: "20px"}]}>
                                        <Text style={styles.rowContent}>Charge Fee</Text>
                                    </View>
                                    <View style={[styles.leftDivider, {width: "100px", paddingLeft: 4, paddingBottom: "20px"}]}>
                                        <Text style={styles.rowContent}>{data?.chargeCode}</Text>
                                    </View>
                                    <View style={[styles.leftDivider, {width: "100px", paddingLeft: 4, paddingBottom: "20px"}]}>
                                        <Text style={styles.rowContent}>{data?.totalFee}</Text>
                                    </View>
                                    <View>
                                        <Text style={[styles.rowContent, {width: "100px", paddingLeft: 4, paddingBottom: "20px"}]}>0.00</Text>
                                    </View>
                                </View>
                                <View style={styles.tableBody}>
                                    <View style={[styles.leftDivider, styles.headItem]}>
                                        <Text style={[styles.rowContent, { fontWeight: "bold]"}]}>Total</Text>
                                    </View>
                                    <View style={[styles.leftDivider, {width: "100px", paddingLeft: 4}]}>
                                        <Text style={styles.rowContent}></Text>
                                    </View>
                                    <View style={[styles.leftDivider, {width: "100px", paddingLeft: 4}]}>
                                        <Text style={styles.rowContent}>{data?.amount}</Text>
                                    </View>
                                    <View>
                                        <Text style={[styles.rowContent, {width: "100px", paddingLeft: 4}]}>0.00</Text>
                                    </View>
                                </View>
                            </View>
                            <View style={styles.wordWrapper}>
                                <Text style={styles.rowTitle}>Amount in words: </Text>
                                <View style={{display:"flex", width: "500px", borderBottom: "1px solid #B9B9B9"}}>
                                    <Text style={styles.rowContent}>{text2words}</Text>
                                </View>
                            </View>
                            <View style={styles.wordWrapper}>
                                <Text style={styles.rowTitle}>Teller No: </Text>
                                <View style={{display:"flex", width: "500px", borderBottom: "1px solid #B9B9B9"}}>
                                    <Text style={styles.rowContent}>{data?.transactionRef}</Text>
                                </View>
                            </View>
                            <View style={styles.wordWrapper}>
                                <Text style={styles.rowTitle}>Issued Date: </Text>
                                <View style={{display:"flex", width: "500px", borderBottom: "1px solid #B9B9B9"}}>
                                    <Text style={styles.rowContent}>{today.toDateString()}</Text>
                                </View>
                            </View>
                            <View style={[styles.generatedBy, {marginTop: "50px"}]}>
                                <Text style={styles.userText}>Generated By:</Text>
                                <Text style={styles.userText}>{`${user?.firstName} ${user?.lastname}`}</Text>
                            </View> 
                            <View style={styles.generatedBy}>
                                <Text style={styles.userText}>Approved By:</Text>
                                <Text style={styles.userText}>{`${user?.firstName} ${user?.lastname}`}</Text>
                            </View>
                        </Page>
                    </Document>
                </PDFViewer>
            </ModalBody>
        </ModalContent>
    </Modal>
  )
}

export default Reciept