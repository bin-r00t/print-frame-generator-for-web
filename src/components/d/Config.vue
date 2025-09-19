<template>
    <div class="config">
        <!-- <pre
            class="m-8 max-w-[800px] bg-white p-4 rounded-lg overflow-hidden"><code class="text-wrap">{{ result }}</code></pre> -->
        <table class="mx-auto w-[600px] bg-gray-200" v-html="result"></table>
    </div>
</template>

<script setup lang="ts">
import './table.normalize.css'
import { pageRender, type TableConfig } from './tools';
import { ref, unref, watchEffect } from 'vue';

window.GLOBAL_DATA = {
    deptName: '投行总部·浙商证券',
    projName: '22宜兴城投非公开发行公司债202111',
    projDesc: 'Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eius at asperiores fugit distinctio aliquid dignissimos voluptas culpa voluptatibus dolores, consectetur cupiditate inventore debitis minima?',
    postTax: '1238442.32',
    crossMoney: '33244.13',
    projIncome: '100000000.00',
    projOutcome: '998424.03',
    tax: '88832.33',
    kernel: '32421',
    pureIncome: '7090894.99',
    basicAward: null,
    cooperateAward: '1000',
    teachAward: '333',
    cooperate2: '999',
    riskAward: '0',
    risAllocThisTime: '0',
    riskAllocRest: '0',
    postAward: '190093',
    postRest: '9999', // 后督奖留存
    postDuration: '5',
    capitalAward: '9999',
    capitalFirst: '888',
    capitalSecond: '888',
    capitalThird: '999',
    allocableTotal: '1000000',
    totalRestThisTime1: '10456.00',
    totalRestThisTime2: '10456.00',
    totalRestThisTime3: '10456.00',
    totalRestThisTime4: '10456.00',
    riskCompensation: '10456.00',
    postAwardRest: '10456.00',
    opinions: [
        {
            id: 'opinion1',
            value: '无异议',
            user: '范静',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion2',
            value: '奖金已核，无异议',
            user: '郑婷',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion3',
            value: '收入已确认，奖励请审核',
            user: '石沙琪',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion4',
            value: '同意',
            user: '周亮',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion5',
            value: '同意',
            user: '肖江峰',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion6',
            value: '无异议',
            user: '袁丁',
            date: '2024-01-02 11:33:00'
        },
        {
            id: 'opinion7',
            value: '同意',
            user: '倪虹',
            date: '2024-01-02 11:33:00'
        },
    ]
}

const configs = ref<TableConfig[]>([
    {
        id: 'row001',
        type: 'row',
        children: [
            {
                id: 'row001col001',
                type: 'col',
                dataType: 'text',
                data: '投行项目奖金审批',
                span: 7,
                dataStyle: {
                    style: {
                        color: 'red',
                        'text-align': 'center',
                        'font-weight': 700 // TODO可优化
                    }
                } // css 属性
            }
        ],
    },
    {
        id: 'row002',
        type: 'row',
        children: [
            {
                id: 'row002col001',
                type: 'col',
                dataType: 'head',
                data: '项目名称',
            },
            {
                id: 'row002col002',
                type: 'col',
                dataType: 'text',
                span: 2,
                data: '22宜兴城投非公开发行债'
            },
            {
                id: 'row002col003',
                type: 'col',
                dataType: 'head',
                data: '部门',
            },
            {
                id: 'row002col004',
                type: 'col',
                dataType: 'custom',
                span: 2,
                data: 'deptName'
            }
        ]
    },
    {
        id: 'row003',
        type: 'row',
        children: [
            {
                id: 'row003001',
                type: 'col',
                dataType: 'head',
                data: '项目基本情况'
            },
            {
                id: 'row003002',
                type: 'col',
                dataType: 'text',
                span: 6,
                data: 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nihil aperiam harum ut dolorum neque quis quos sit et velit! Consequuntur ipsa totam eligendi voluptatem amet laborum itaque, dolorum error eos incidunt magnam praesentium! Architecto voluptates saepe minus suscipit nam porro accusantium. Dolorum tempora voluptates velit porro maiores adipisci, eum cupiditate laborum quam! Porro cumque nesciunt, magnam tempore alias reprehenderit error voluptatem voluptas expedita inventore. Molestias illum repellat culpa nemo autem saepe, temporibus, nobis commodi distinctio dignissimos praesentium voluptatum nostrum non ab vitae mollitia tempore dicta inventore tempora corrupti nesciunt dolorem, eum illo sapiente! Accusamus laboriosam qui nihil molestiae nulla. Sequi fugiat id, saepe rerum, quidem tenetur totam impedit, nobis consectetur facere sint maxime neque. Dolore veritatis dicta perspiciatis asperiores ad amet, aperiam nulla iure consequuntur incidunt ex corrupti magnam qui debitis repellendus voluptas aut unde veniam saepe fuga nobis reiciendis natus. Ipsum fugit debitis eaque necessitatibus mollitia laborum nulla, accusantium laudantium iste a vero? Aperiam amet voluptas magni quis accusamus expedita. Non vero perspiciatis harum consectetur omnis eaque. Ea temporibus dolor quidem quod eligendi et aliquam voluptatum id fugit, repudiandae velit, amet iusto alias officiis, ut corrupti accusantium odit? Aperiam repellat cum error vero! Laborum pariatur in dolore saepe earum.'
            }
        ]
    },
    {
        id: 'row004',
        type: 'row',
        children: [
            {
                id: 'row004col001',
                type: 'col',
                dataType: 'head',
                data: '增值税税后收入(元)'
            },
            {
                id: 'row004col002',
                type: 'col',
                dataType: 'text',
                span: 2,
                data: '1299334.00'
            },
            {
                id: 'row004col003',
                type: 'col',
                dataType: 'head',
                data: '交叉销售收入(元)'
            },
            {
                id: 'row004col004',
                type: 'col',
                dataType: 'text',
                span: 2,
                data: '88334.00'
            },
        ]
    },
    {
        id: 'row005',
        type: 'row',
        children: [
            { id: 'row005col001', type: 'col', dataType: 'head', data: '项目业务收入(元)' },
            { id: 'row005col002', type: 'col', dataType: 'custom', data: 'projIncome' },
            {
                id: 'row005col003', type: 'col', dataType: 'head', data: '项目业务支出(元)'
            },
            {
                id: 'row005col004', type: 'col', dataType: 'custom', dataStyle: {
                    style: {
                        padding: '0',
                        border: 'none'
                    }
                }, children: [
                    {
                        id: 'row0050', type: 'row', children: [
                            { id: 'row005col001col001', type: 'col', dataType: 'head', data: '税金(元)' },
                            { id: 'row005col001col002', type: 'col', dataType: 'custom', data: 'tax' }
                        ],
                    },
                    {
                        id: 'row0051', type: 'row', children: [
                            { id: 'row005col001col001', type: 'col', dataType: 'head', data: '内核津贴(元)' },
                            { id: 'row005col001col002', type: 'col', dataType: 'custom', data: 'kernel' }
                        ]
                    },
                ]
            },
            {
                id: 'row005col005', type: 'col', dataType: 'head', data: '项目业务支出(元)'
            },
            {
                id: 'row005col006', type: 'col', dataType: 'text', data: '90842'
            },
        ]
    },
    {
        id: 'row0010',
        type: 'row',
        children: [
            {
                id: 'row0010col001',
                type: 'col',
                dataType: 'text',
                dataStyle: {
                    style: {
                        'text-align': 'center',
                        'font-weight': 'bold'
                    }
                },
                span: 7,
                data: '尾部'
            }
        ]
    }
])

const result = ref<string>('')
watchEffect(() => {
    const _html = pageRender(unref(configs))
    result.value = _html
})
</script>

<style>
@media print {
  @page {
    margin: 0;
    size: landscape;
  }

  body {
    margin: 0;
    padding: 0;
  }

  .config {
    width: 100vw !important;
    margin: 0 !important;
    padding: 0 !important;
  }

  table {
    width: 100vw !important;
    max-width: none !important;
    table-layout: fixed !important;
    border-collapse: collapse !important;
  }

  th, td {
    page-break-inside: avoid !important;
    word-wrap: break-word !important;
    overflow-wrap: break-word !important;
    border: 1px solid #000 !important;
  }

  * {
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
}
</style>