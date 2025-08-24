import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { ChartsService } from 'src/app/charts.service';

@Component({
  selector: 'app-bar',
  templateUrl: './bar.component.html',
  styleUrls: ['./bar.component.css']
})
export class BarComponent implements  OnInit{
  
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
  datasets:[{
    data:[],
  }],
  }
 
  public barChartOptions: ChartOptions<'bar'> = {
    responsive: false,
  }

  public barChartLegend = true;

  constructor(private service:ChartsService){}

  ngOnInit(): void {
    this.service.getBarData().subscribe((res:any)=>{
      console.log(res)
       
        console.log('working')
        
        const lables = res.map((item:any)=>item.country);
        const values = res.map((item:any)=>item.visits)

        this.barChartData = {
          labels: lables,
          datasets:[{
            data: values,
             borderColor: 'rgba(75, 192, 192, 1)', // Line color
            backgroundColor: 'rgba(75, 192, 192, 0.2)', // Fill color
            
          }]
        } 
       })
  
  }

}
  





