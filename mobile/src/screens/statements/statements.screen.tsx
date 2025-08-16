import React, { useEffect } from "react";
import BaseScreen from "../../shared/components/base-screen.component";
import { StatementCard } from "./components/statement-card";
import { FlatList } from "react-native";
import { useIsFocused, useNavigation } from "@react-navigation/native";
import { useGetBillingTypeQuery } from "../../api/statement.api";
import { GetBillingTypeDto, GetUserDto } from "../../app/core/openapi";
import { useAppSelector } from "../../redux/store";
import { LoadingComponent } from "../../shared/components/loading-component";


const StatementsScreen = (): React.JSX.Element => {
    const user: GetUserDto | null = useAppSelector((state) => state.authReducer.user);
    const isFocused = useIsFocused()
    
    const { data, isLoading, refetch, isError, error } =
    useGetBillingTypeQuery(user!?.id);
    const [searchText, setSearchText] = React.useState<string>('');
    const [filteredData, setFilteredData] = React.useState<any[]>([]);
    const navigation = useNavigation();
    const [statementsData, setStatementsData] = React.useState<GetBillingTypeDto[]>();
    useEffect(()=>{
        
  
        if(isFocused){
            refetch();
        }
        if(data)
        setStatementsData(data);
    },[isFocused, data])



    return (
        <BaseScreen showHeader={true} shouldBeLoggedIn={true}>
             {isLoading?<LoadingComponent/>:  <FlatList
                keyExtractor={(item) => item.id }
                style={{ height: '80%', margin: 2, marginTop: 5, paddingTop: 5 }}
                numColumns={2}
                data={searchText.length > 0 && filteredData.length > 0 ? filteredData :statementsData}
                renderItem={(result) => (
                    <StatementCard
                        key={result.item.id}
                        icon={null}
                        title={result.item.title}
                        onPressCallBack={() => {
                            navigation.navigate('Statement', { screen: 'BillList',params: { data: result.item.bills}})
                        }}
                    />
                )}
            />
        }
        </BaseScreen>
    );
}

export default StatementsScreen;
