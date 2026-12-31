import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import '../model.dart';
import 'activity.dart';
import 'graph.dart';
import 'shop.dart';

final stateTopic = Topic(
  id: 'state',
  title: 'State with Riverpod',
  group: Group.state,
  icon: Icons.account_tree_outlined,
  blurb:
      'A small shop under a live graph of its providers. A box flashes when its provider recomputes.',
  hint: 'Add something to the cart',
  docs: Uri.parse('https://pub.dev/packages/flutter_riverpod'),
  ownApp: true,
  controls: const [
    Toggle('select', 'Rows use select', initial: true),
    Range('discount', 'Discount', 10, min: 0, max: 50, step: 5, unit: '%'),
    Choice('currency', 'Currency', ['eur', 'usd', 'inr']),
  ],
  examples: const [
    Example('Rebuild one row', {}),
    Example('Rebuild every row', {'select': false}),
    Example('Half price in rupees', {'discount': 50.0, 'currency': 'inr'}),
  ],
  note: 'The code has the shop and its providers, without the graph.',
  preview: (v) => _StateDemo(v),
  code: (v) => Snippet.classes(
    _shopCode
        .replaceAll('DISCOUNT', number((100 - v.n('discount')) / 100))
        .replaceAll('CURRENCY', v.s('currency'))
        .replaceAll(
          'QUANTITY',
          v.b('select')
              ? 'ref.watch(\n'
                    '      // Rebuild only when this row\'s own quantity changes.\n'
                    '      cartProvider.select((cart) => cart[product] ?? 0),\n'
                    '    )'
              : 'ref.watch(cartProvider)[product] ?? 0',
        ),
    imports: const ['package:flutter_riverpod/flutter_riverpod.dart'],
  ),
);

const _shopCode = r'''
/// Prices in euros.
const prices = {'Enamel mug': 12.0, 'Notebook': 9.5, 'Canvas tote': 18.0};

enum Currency {
  eur('€', 1),
  usd(r'$', 1.08),
  inr('₹', 90);

  const Currency(this.symbol, this.rate);

  final String symbol;
  final double rate;
}

// What the user changes.

class Cart extends Notifier<Map<String, int>> {
  @override
  Map<String, int> build() => const {};

  void add(String product) =>
      state = {...state, product: (state[product] ?? 0) + 1};
}

final cartProvider = NotifierProvider<Cart, Map<String, int>>(Cart.new);

// What follows from it. Each one recomputes only when something it watches changes.

final subtotalProvider = Provider<double>((ref) {
  final cart = ref.watch(cartProvider);
  return cart.entries.fold(0, (sum, e) => sum + prices[e.key]! * e.value);
});

final totalProvider = Provider<double>(
  (ref) => ref.watch(subtotalProvider) * DISCOUNT,
);

final totalLabelProvider = Provider<String>((ref) {
  const currency = Currency.CURRENCY;
  final total = ref.watch(totalProvider) * currency.rate;
  return '${currency.symbol}${total.toStringAsFixed(2)}';
});

class Example extends StatelessWidget {
  const Example({super.key});

  @override
  Widget build(BuildContext context) {
    return ProviderScope(
      child: MaterialApp(
        debugShowCheckedModeBanner: false,
        theme: ThemeData(
          colorSchemeSeed: const Color(0xFF137A34),
          brightness: Brightness.light,
        ),
        home: Scaffold(
          appBar: AppBar(title: const Text('Shop')),
          body: Column(
            children: [
              for (final product in prices.keys) ProductRow(product),
              const Divider(),
              const Total(),
            ],
          ),
        ),
      ),
    );
  }
}

class ProductRow extends ConsumerWidget {
  const ProductRow(this.product, {super.key});

  final String product;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final quantity = QUANTITY;
    debugPrint('$product was built');
    return ListTile(
      title: Text(product),
      subtitle: Text('$quantity in the cart'),
      trailing: IconButton(
        tooltip: 'Add $product',
        onPressed: () => ref.read(cartProvider.notifier).add(product),
        icon: const Icon(Icons.add_circle_outline),
      ),
    );
  }
}

class Total extends ConsumerWidget {
  const Total({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    return ListTile(
      title: const Text('Total'),
      trailing: Text(
        ref.watch(totalLabelProvider),
        style: Theme.of(context).textTheme.headlineSmall,
      ),
    );
  }
}''';

class _StateDemo extends StatefulWidget {
  const _StateDemo(this.v);

  final Values v;

  @override
  State<_StateDemo> createState() => _StateDemoState();
}

class _StateDemoState extends State<_StateDemo> {
  final _activity = Activity();
  late final _container = ProviderContainer(
    observers: [ActivityObserver(_activity)],
  );

  /// Builds of each row, to show what `select` saves.
  final _builds = <String, int>{};

  @override
  void initState() {
    super.initState();
    _apply();
  }

  @override
  void didUpdateWidget(_StateDemo old) {
    super.didUpdateWidget(old);
    if (old.v == widget.v) return;
    if (old.v.b('select') != widget.v.b('select')) _builds.clear();
    // Providers can't change while the tree builds.
    WidgetsBinding.instance.addPostFrameCallback((_) {
      if (mounted) _apply();
    });
  }

  void _apply() {
    _container.read(discountProvider.notifier).set(widget.v.i('discount'));
    _container
        .read(currencyProvider.notifier)
        .set(Currency.values.byName(widget.v.s('currency')));
  }

  @override
  void dispose() {
    _container.dispose();
    _activity.dispose();
    super.dispose();
  }

  @override
  Widget build(BuildContext context) {
    final text = Theme.of(context).textTheme;
    return UncontrolledProviderScope(
      container: _container,
      child: Scaffold(
        body: ListView(
          padding: const EdgeInsets.fromLTRB(12, 16, 12, 16),
          children: [
            SizedBox(
              height: graphHeight,
              child: ProviderGraph(activity: _activity),
            ),
            const SizedBox(height: 12),
            for (final p in products)
              _ProductRow(
                product: p,
                select: widget.v.b('select'),
                builds: _builds,
              ),
            const Divider(),
            Consumer(
              builder: (context, ref, _) => ListTile(
                title: Text('${ref.watch(itemCountProvider)} items'),
                trailing: Text(
                  ref.watch(totalLabelProvider),
                  style: text.headlineSmall,
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}

class _ProductRow extends ConsumerWidget {
  const _ProductRow({
    required this.product,
    required this.select,
    required this.builds,
  });

  final Product product;
  final bool select;
  final Map<String, int> builds;

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final quantity = select
        ? ref.watch(cartProvider.select((cart) => cart[product.id] ?? 0))
        : ref.watch(cartProvider)[product.id] ?? 0;
    final count = builds[product.id] = (builds[product.id] ?? 0) + 1;
    final cart = ref.read(cartProvider.notifier);
    return ListTile(
      contentPadding: const EdgeInsets.symmetric(horizontal: 8),
      title: Text(product.name),
      subtitle: Text('built ×$count'),
      trailing: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          IconButton(
            tooltip: 'Remove ${product.name}',
            onPressed: quantity == 0 ? null : () => cart.remove(product.id),
            icon: const Icon(Icons.remove_circle_outline),
          ),
          Text('$quantity'),
          IconButton(
            tooltip: 'Add ${product.name}',
            onPressed: () => cart.add(product.id),
            icon: const Icon(Icons.add_circle_outline),
          ),
        ],
      ),
    );
  }
}
