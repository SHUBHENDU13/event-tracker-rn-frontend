import { StyleSheet, Text, View, TextInput } from 'react-native'
import React, { useState } from 'react'
// import { TextInput } from 'react-native-gesture-handler'
// import { FontAwesome, FontAwesome5, Feather } from '@expo/vector-icons'
import FontAwesome from "@react-native-vector-icons/fontawesome";
import FontAwesome5 from "@react-native-vector-icons/fontawesome5";
import Feather from "@react-native-vector-icons/feather";

const Input = props => {

    // console.log('in input component...');
    
    const [value, setValue] = useState(props.initialValue)

    // const {iconPack: IconPack, icon, size, color} = props;

    const onChangeText = text => {
        setValue(text);
        if(props.onChangeText){
            props.onChangeText(text);
        }
    }

    // Map icon family strings to components
    const getIconComponent = (iconPack) => {
        switch(iconPack) {
            case 'FontAwesome':
                return FontAwesome;
            case 'FontAwesome5':
                return FontAwesome5;
            case 'Feather':
                return Feather;
            default:
                return Feather; // default fallback
        }
    }

    const IconComponent = props.iconPack ? getIconComponent(props.iconPack) : null;

    return (
        <View style={styles.container}>
            <View style={styles.headerContainer}>
                {/* props.icon && <IconPack name={icon} size={size || 15} color={color || 'white'} /> */}
                {
                    props.icon && IconComponent && <IconComponent
                    name={props.icon}
                    size={props.iconSize || 15} 
                    style={styles.icon}/>
                }
                <Text style={styles.inputTitle}>{props.fieldHeader}</Text>
            </View>
            <TextInput 
                placeholder={props.placeholder}
                onChangeText={onChangeText}
                style={{...styles.inputBoxStyle, ...props.style}}
                value={value}
                autoCapitalize=''
            />
        </View>
    )
}

export default Input

const styles = StyleSheet.create({
    container: {
        width:'100%',
        marginVertical: 5
    },
    headerContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    inputTitle:{
        fontFamily: 'medium',
        fontSize: 14,
        color: 'white',
        marginLeft: 8
    },
    inputBoxStyle: {
        backgroundColor: 'white',
        padding: 8,
        borderWidth: 1,
        borderColor: 'white',
        opacity: 0.7,
        marginTop: 3,
        paddingLeft: 15
    },
    icon: {
        color: 'white'
    }
})