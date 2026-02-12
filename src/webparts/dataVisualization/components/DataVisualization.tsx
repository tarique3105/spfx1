import * as React from 'react';
import type { IDataVisualizationProps } from './IDataVisualizationProps';
import { ChartControl, ChartType } from '@pnp/spfx-controls-react/lib/ChartControl';
import {sp} from "@pnp/sp/presets/all";
import { useDispatch,useSelector } from 'react-redux';
import { loadCharts } from '../Redux/action';
import type { AppDispatch } from '../Redux/store';
const DataVisualization:React.FC<IDataVisualizationProps>=(props)=>{
  const dispatch=useDispatch<AppDispatch>();
  const {barData,pieData,doughnutData,lineDta,bubbleData,loading}=useSelector((state:any)=>state);
  React.useEffect(()=>{
    sp.setup({
      spfxContext:props.context as any
    });
    dispatch(loadCharts(props.siteurl));
  },[props.siteurl]);
if(loading) return<h3>Loading charts.....</h3>
  return(
    <>
    <ChartControl
    type={ChartType.Bar} datapromise={Promise.resolve(barData)}
    />
     <ChartControl
    type={ChartType.Pie} datapromise={Promise.resolve(pieData)}
    />
     <ChartControl
    type={ChartType.Doughnut} datapromise={Promise.resolve(doughnutData)}
    />
     <ChartControl
    type={ChartType.Line} datapromise={Promise.resolve(lineDta)}
    />
     <ChartControl
    type={ChartType.Bubble} datapromise={Promise.resolve(bubbleData)}
    />
    </>
  )
}

export default DataVisualization;