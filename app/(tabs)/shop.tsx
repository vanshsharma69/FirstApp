import { View , Text , StyleSheet } from "react-native";


export default function Shop(){
    return (
        <View style={styles.View}>
            <Text>Shop Screen</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    View:{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
})
