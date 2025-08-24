import { Component, OnInit } from '@angular/core';
import { ChartConfiguration, ChartOptions, LogarithmicScale } from 'chart.js';
import { ChartsService } from 'src/app/charts.service';

@Component({
  selector: 'app-line',
  templateUrl: './line.component.html',
  styleUrls: ['./line.component.css'],
})
export class LineComponent implements OnInit {
  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
      },
    ],
  };
  public lineChartOptions: ChartOptions<'line'> = {
    responsive: false,
  };
  public lineChartLegend = true;

  constructor(private service: ChartsService) {}

  ngOnInit(): void {
    this.service.getLineData().subscribe((res: any) => {
      const data = res.data;
      console.log(data);

      const lables = data.map((item: any) => item.country);
      const values = data.map((item: any) => item.visits);

      this.lineChartData = {
        labels: lables,
        datasets: [
          {
            label: 'Monthly Sales',
            data: values,
            borderColor: 'rgba(75, 192, 192, 1)', // Line color
            backgroundColor: 'rgba(75, 192, 192, 0.2)', // Fill color
            fill: false, // Set to true if you want area under the line filled
            tension: 0.4, // Smooth curves
          },
        ],
      };
    });
  }
}
