import { StatusBar } from 'expo-status-bar';
import { Image, Text, TextInput, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import styles from './css/style';
import FormField from './components/FormField';
import Button from './components/Button';
import { Link } from 'expo-router';
import ButtonArea from './components/ButtonArea';

export default function Cadastro() {
  return (
    <View style={styles.container}>
        <Image source={require("../assets/sesisenai.png")} style={styles.imagem}/>
        <View style={styles.main}>
          <FormField placeholder={'Insira seu nome'} label={'Nome'} secure={false}></FormField>
          
          <FormField placeholder={'Insira seu e-mail'} label={'E-mail'} secure={false}></FormField>

          <FormField placeholder={'Crie uma senha'} label={'Senha'} secure={true}/>

          <View style={styles.links}>
            <Link href={"/login"} style={styles.linksTexto}>fazer login</Link>
          </View>
        </View>

        <ButtonArea text={'Cadastrar-se'}/>

        <StatusBar style="auto"></StatusBar>
    </View>
  );
}