import { Component, Injector, OnInit } from '@angular/core';
import { MemberService } from '@openapi/index';
import { AppBaseComponent } from '@shared/components/app-base.component';
import { ApexOptions } from 'ng-apexcharts';

@Component({
  selector: 'app-graph-members-province',
  templateUrl: './graph-members-province.component.html',
  styleUrls: ['./graph-members-province.component.scss']
})
export class GraphMembersProvinceComponent extends AppBaseComponent implements OnInit {
  graphSummary: ApexOptions | null = null;

  constructor(
    injector: Injector,
    private memberService: MemberService,
  ) { super(injector); }

  ngOnInit(): void {
    this.loadChartData();
  }

  async loadChartData() {
      this.memberService.approvedProvinceCount().subscribe({
        next: (response) => {
          const labels = response.map(item => item.province || 'Unknown');
          const seriesData = response.map(item => +item.count);
    
          this.graphSummary = {
            series: [
              {
                name: '',
                data: seriesData
              }
            ],
            chart: {
              type: 'bar',
              height: 400,
              toolbar: { show: true }
            },
            // title: {
            //   text: 'Members per Province',
            //   align: 'center',
            //   style: { fontSize: '20px' }
            // },
            xaxis: {
              categories: labels,
              title: { 
                text: 'Province',
                style: {
                  fontSize: '14px',
                  fontWeight: 'bold',
                },
                // offsetY: 100
              }
            },
            yaxis: {
              title: {
                text: 'Members',
                style: {
                  fontSize: '14px',
                }
              }
            },
            tooltip: {
              enabled: true,
              y: { formatter: (val: number) => `${val} member(s)` }
            },
            plotOptions: {
              bar: {
                horizontal: false,
                columnWidth: '80%',
              }
            },
            dataLabels: {
              enabled: true
            },
            fill: {
              colors: ['#28a745']
            }
          };
        },
        error: (error) => {
          this.notify.error("Error loading chart data");
        }
      });
  }
}
